const OpenAI = require('openai');

const stepPrompts = {
  clean: (input) => `Clean the following text. Remove extra spaces and grammar issues. Return only the cleaned text.\n\nText:\n${input}`,
  summarize: (input) => `Summarize the following text in 5 lines:\n\n${input}`,
  keypoints: (input) => `Extract bullet point key insights:\n\n${input}`,
  tag: (input) => `Classify this text into one category: Technology, Finance, Health, Education, Other.\nReturn only the category name.\n\nText:\n${input}`
};

const stepLabels = {
  clean: 'Clean Text',
  summarize: 'Summarize',
  keypoints: 'Extract Key Points',
  tag: 'Tag Category'
};

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing');
  }

  return new OpenAI({
    apiKey,
    baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/'
  });
}

const RETRY_DELAYS = [2000, 4000, 8000];

async function callWithRetry(fn) {
  for (let i = 0; i <= RETRY_DELAYS.length; i++) {
    try {
      return await fn();
    } catch (error) {
      const is429 = error?.status === 429 || error?.code === 429;
      if (is429 && i < RETRY_DELAYS.length) {
        console.log(`Rate limited (429). Retrying in ${RETRY_DELAYS[i] / 1000}s...`);
        await new Promise((r) => setTimeout(r, RETRY_DELAYS[i]));
        continue;
      }
      throw error;
    }
  }
}

async function runStep(step, input) {
  const promptBuilder = stepPrompts[step];
  if (!promptBuilder) {
    throw new Error(`Unsupported step: ${step}`);
  }

  const client = getClient();
  const model = 'gemini-2.5-flash';
  const response = await callWithRetry(() =>
    client.chat.completions.create({
      model,
      messages: [
        {
          role: 'system',
          content: 'You are a concise, helpful workflow assistant.'
        },
        {
          role: 'user',
          content: promptBuilder(input)
        }
      ],
      temperature: 0.2
    })
  );

  return response.choices?.[0]?.message?.content?.trim() || '';
}

let healthCache = { result: null, timestamp: 0 };
const HEALTH_CACHE_TTL = 60000;

async function checkLlmHealth() {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return { ok: false, message: 'GEMINI_API_KEY missing' };
    }
    if (healthCache.result && Date.now() - healthCache.timestamp < HEALTH_CACHE_TTL) {
      return healthCache.result;
    }

    const client = getClient();
    await callWithRetry(() => client.models.list());

    const result = { ok: true, message: 'LLM reachable' };
    healthCache = { result, timestamp: Date.now() };
    return result;
  } catch (error) {
    const result = { ok: false, message: error.message };
    healthCache = { result, timestamp: Date.now() - HEALTH_CACHE_TTL + 10000 };
    return result;
  }
}

module.exports = {runStep, checkLlmHealth, stepLabels};