# Workflow Builder

A mini workflow app where users can create 2–4 step AI workflows, run them on any text, inspect each step's output, review the last 5 runs, and monitor system health — all through a polished React UI.

## Features

- **Workflow Builder** — Create named workflows by selecting 2–4 AI step types: Clean Text, Summarize, Extract Key Points, Tag Category.
- **Sequential Execution** — Run workflow steps in order using Google Gemini (via OpenAI-compatible API), with automatic retry + exponential backoff on 429 rate limits.
- **Step-by-Step Output** — View the output of every step in the pipeline after execution.
- **Run History** — Stores and displays the last 5 run history entries with input, steps, and outputs.
- **Health Dashboard** — Live status page showing Backend, Database (MongoDB), and LLM connectivity.

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, Vite 5, Tailwind CSS 3, React Router DOM 6, Axios |
| **Backend** | Node.js, Express 4, Mongoose 8 |
| **Database** | MongoDB |
| **LLM** | Google Gemini (`gemini-2.5-flash`) via OpenAI-compatible endpoint |

## Folder Structure

```
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── src/
│       ├── main.jsx              # App entry point (BrowserRouter)
│       ├── App.jsx               # Root layout + routing
│       ├── api.js                # Axios client & API helpers
│       ├── styles.css            # Tailwind imports + base styles
│       └── pages/
│           ├── Home.jsx          # Landing page with nav cards
│           ├── Builder.jsx       # Workflow creation form
│           ├── Run.jsx           # Workflow execution + history
│           └── Status.jsx        # System health dashboard
├── backend/
│   ├── server.js                 # Express app, MongoDB connect, health endpoint
│   ├── package.json
│   ├── controllers/
│   │   ├── workflow.controller.js
│   │   └── run.controller.js
│   ├── routes/
│   │   ├── workflow.routes.js
│   │   └── run.routes.js
│   ├── models/
│   │   ├── Workflow.js           # name + steps (2–4 from allowed set)
│   │   └── RunHistory.js         # workflowId, input, steps, outputs
│   └── services/
│       └── llm.service.js        # Gemini chat completions + retry logic
├── .env.example
└── README.md
```

## Setup

### Prerequisites

- Node.js (v18+)
- MongoDB instance (local or Atlas)
- Google Gemini API key

### 1) Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory (or copy from root):

```bash
cp ../.env.example .env
```

Fill in the required values:

```env
PORT=8000
MONGODB_URI=mongodb://localhost:27017/workflow-builder
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the server:

```bash
npm run dev    # with hot-reload (nodemon)
# or
npm start      # production
```

The backend runs on **http://localhost:8000** by default (configured via `PORT`).

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on **http://localhost:3000** and expects the backend at `http://localhost:8000` by default. To override, set the `VITE_API_URL` environment variable.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/workflows` | Create a new workflow (`{ name, steps }`) |
| `GET` | `/workflows` | List all workflows (newest first) |
| `POST` | `/run/:workflowId` | Execute a workflow (`{ inputText }`) |
| `GET` | `/runs?limit=5` | Get recent run history |
| `GET` | `/health` | System health check (backend, database, LLM) |

### Workflow Steps

Steps must be 2–4 unique values from:

| Key | Label | Description |
|-----|-------|-------------|
| `clean` | Clean Text | Removes extra spaces and fixes grammar |
| `summarize` | Summarize | Condenses text into 5 lines |
| `keypoints` | Extract Key Points | Extracts bullet-point key insights |
| `tag` | Tag Category | Classifies text as Technology, Finance, Health, Education, or Other |

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `PORT` | No | `8000` | Backend server port |
| `MONGODB_URI` | Yes | — | MongoDB connection string |
| `GEMINI_API_KEY` | Yes | — | Google Gemini API key |
| `VITE_API_URL` | No | `http://localhost:8000` | Backend URL for the frontend |

## Known Limitations

- No authentication or multi-user separation.
- LLM health check and workflow execution depend on a valid Gemini API key with available quota.
- Basic input validation (not production-hardened).
- No automated tests included yet.
- 1.5 s delay inserted between sequential LLM calls to avoid rate limiting.


## Author

- Gopal Mehtre. (This is a assignment for Aggroso).
