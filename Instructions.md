## These are the instructions for the workflow (How does the app work?).

---

### Overview

The Workflow Builder is a full-stack application that lets users define multi-step AI text-processing pipelines, execute them against any input text, and review the results. It consists of a **React frontend** (port 3000) communicating with an **Express backend** (port 8000) that stores data in **MongoDB** and calls **Google Gemini** for LLM processing.

---

### Application Pages

The frontend has four pages accessible via the top navigation bar:

| Page | Route | Purpose |
|------|-------|---------|
| **Home** | `/` | Landing page with quick-access cards to Builder, Run, and Status |
| **Builder** | `/builder` | Create new workflows by naming them and selecting 2–4 AI steps |
| **Run** | `/run` | Select a workflow, provide input text, execute it, and view step outputs + run history |
| **Status** | `/status` | Live health dashboard for Backend, Database, and LLM connectivity |

---

### End-to-End Workflow

#### Step 1 — Create a Workflow (Builder Page)

1. Navigate to `/builder`.
2. Enter a **workflow name** (e.g., "Content Analyzer").
3. Select **2 to 4 steps** from the available step types (at least 2 must be selected, maximum 4):

   | Step Key | Label | What It Does |
   |----------|-------|--------------|
   | `clean` | Clean Text | Removes extra spaces and fixes grammar issues |
   | `summarize` | Summarize | Condenses the text into 5 lines |
   | `keypoints` | Extract Key Points | Extracts bullet-point key insights |
   | `tag` | Tag Category | Classifies text into one of: Technology, Finance, Health, Education, Other |

4. Click **"Save Workflow"**.
5. The frontend sends a `POST /workflows` request with `{ name, steps }` to the backend.
6. The backend validates the payload (name required, steps must be 2–4 unique values from the allowed set), creates a `Workflow` document in MongoDB, and returns it.

#### Step 2 — Run a Workflow (Run Page)

1. Navigate to `/run`.
2. The page automatically loads all saved workflows from `GET /workflows` and the last 5 runs from `GET /runs?limit=5`.
3. **Select a workflow** from the dropdown (shows name + step flow like `clean → summarize → tag`).
4. **Enter or edit the input text** in the textarea.
5. Click **"Run"**.
6. The frontend sends a `POST /run/:workflowId` request with `{ inputText }`.

#### Step 3 — Backend Executes the Pipeline

When the backend receives a run request, it processes the workflow steps **sequentially**:

```
Input Text
   │
   ▼
┌─────────────────────┐
│  Step 1 (e.g. clean) │ ──► Gemini API call ──► Output 1
└─────────────────────┘
   │ Output 1 becomes input for Step 2
   ▼
┌──────────────────────────┐
│  Step 2 (e.g. summarize)  │ ──► Gemini API call ──► Output 2
└──────────────────────────┘
   │ Output 2 becomes input for Step 3
   ▼
┌────────────────────────┐
│  Step 3 (e.g. keypoints) │ ──► Gemini API call ──► Output 3
└────────────────────────┘
   │
   ▼
  Final Result (all step outputs collected)
```

**Key execution details:**

- Each step's output is **piped as input** to the next step (chained processing).
- A **1.5-second delay** is inserted between consecutive LLM calls to avoid rate limiting.
- The LLM service uses **Google Gemini** (`gemini-2.5-flash`) via the OpenAI-compatible endpoint with the `openai` npm package.
- If the API returns a **429 (rate limit)** error, the service **retries up to 3 times** with exponential backoff (2s → 4s → 8s).
- Each step has a specific **system prompt** and the model runs at **temperature 0.2** for consistent results.

#### Step 4 — Store & Return Results

After all steps complete:

1. The backend creates a `RunHistory` document in MongoDB containing:
   - `workflowId` and `workflowName`
   - `inputText` (original user input)
   - `steps` (ordered list of step keys)
   - `outputs` (array of `{ step, output }` for each step)
   - `createdAt` timestamp
2. The response is returned to the frontend with all step outputs.

#### Step 5 — View Results (Run Page)

- The **Step Outputs** section appears showing each step's result in order, numbered and labeled.
- The **Recent Runs** section (bottom of the page) refreshes to include the new run.
- Each history entry shows the workflow name, timestamp, truncated input, and all step outputs.

---

### Health Check (Status Page)

Navigate to `/status` to see the live health of three components:

| Component | How It's Checked |
|-----------|-----------------|
| **Backend** | Always `ok: true` if the endpoint responds |
| **Database** | Checks `mongoose.connection.readyState === 1` |
| **LLM** | Calls `client.models.list()` on the Gemini API (cached for 60 seconds) |

Each row displays a green (healthy) or red (unhealthy) indicator with a status message.

---

### Data Flow Diagram

```
┌──────────────┐         ┌──────────────────┐         ┌──────────┐
│   Frontend   │ ◄─────► │  Express Backend  │ ◄─────► │ MongoDB  │
│  (React +    │  Axios   │  (Port 8000)      │Mongoose │          │
│   Vite)      │  HTTP    │                    │         │          │
│  Port 3000   │         │                    │         │          │
└──────────────┘         └────────┬───────────┘         └──────────┘
                                  │
                                  │ OpenAI SDK
                                  ▼
                         ┌──────────────────┐
                         │  Google Gemini    │
                         │  (gemini-2.5-flash)│
                         └──────────────────┘
```

---

### API Request/Response Examples

#### Create Workflow

```
POST /workflows
Body: { "name": "Content Analyzer", "steps": ["clean", "summarize", "tag"] }

Response (201):
{
  "_id": "...",
  "name": "Content Analyzer",
  "steps": ["clean", "summarize", "tag"],
  "createdAt": "...",
  "updatedAt": "..."
}
```

#### Run Workflow

```
POST /run/:workflowId
Body: { "inputText": "AI is transforming healthcare and finance..." }

Response (201):
{
  "runId": "...",
  "workflowName": "Content Analyzer",
  "inputText": "AI is transforming healthcare and finance...",
  "outputs": [
    { "step": "clean", "label": "Clean Text", "output": "AI is transforming healthcare and finance." },
    { "step": "summarize", "label": "Summarize", "output": "..." },
    { "step": "tag", "label": "Tag Category", "output": "Technology" }
  ],
  "createdAt": "..."
}
```

#### Get Run History

```
GET /runs?limit=5

Response (200): [ { "_id": "...", "workflowName": "...", "inputText": "...", "steps": [...], "outputs": [...], "createdAt": "..." }, ... ]
```

#### Health Check

```
GET /health

Response (200):
{
  "backend":  { "ok": true,  "message": "Backend is running" },
  "database": { "ok": true,  "message": "Database connected" },
  "llm":      { "ok": true,  "message": "LLM reachable" }
}
```
