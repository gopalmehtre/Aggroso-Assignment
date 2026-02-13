const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const workflowRoutes = require('./routes/workflow.routes');
const runRoutes = require('./routes/run.routes');
const { checkLlmHealth } = require('./services/llm.service');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.use('/', workflowRoutes);
app.use('/', runRoutes);

app.get('/health', async (_req, res) => {
  const dbOk = mongoose.connection.readyState === 1;
  const llm = await checkLlmHealth();

  return res.json({
    backend: { ok: true, message: 'Backend is running' },
    database: {
      ok: dbOk,
      message: dbOk ? 'Database connected' : 'Database not connected'
    },
    llm
  });
});

async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

start();
