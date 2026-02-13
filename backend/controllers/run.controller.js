const { Workflow } = require('../models/Workflow');
const RunHistory = require('../models/RunHistory');
const { runStep, stepLabels } = require('../services/llm.service');

async function executeWorkflow(req, res) {
  try {
    const { workflowId } = req.params;
    const { inputText } = req.body;

    if (!inputText?.trim()) {
      return res.status(400).json({ message: 'inputText is required.' });
    }

    const workflow = await Workflow.findById(workflowId);
    if (!workflow) {
      return res.status(404).json({ message: 'Workflow not found.' });
    }

    let currentInput = inputText;
    const outputs = [];

    for (let i = 0; i < workflow.steps.length; i++) {
      if (i > 0) await new Promise((r) => setTimeout(r, 1500));
      const step = workflow.steps[i];
      const output = await runStep(step, currentInput);
      outputs.push({ step, label: stepLabels[step], output });
      currentInput = output;
    }

    const runRecord = await RunHistory.create({
      workflowId: workflow._id,
      workflowName: workflow.name,
      inputText,
      steps: workflow.steps,
      outputs: outputs.map(({ step, output }) => ({ step, output }))
    });

    return res.status(201).json({
      runId: runRecord._id,
      workflowName: workflow.name,
      inputText,
      outputs,
      createdAt: runRecord.createdAt
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function getRuns(req, res) {
  try {
    const limit = Number.parseInt(req.query.limit, 10) || 5;
    const runs = await RunHistory.find().sort({ createdAt: -1 }).limit(limit);
    return res.json(runs);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = {executeWorkflow, getRuns};