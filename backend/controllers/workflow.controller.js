const { Workflow, ALLOWED_STEPS } = require('../models/Workflow');

async function createWorkflow(req, res) {
  try {
    const { name, steps } = req.body;

    if (!name || !Array.isArray(steps)) {
      return res.status(400).json({ message: 'name and steps are required.' });
    }

    const uniqueSteps = [...new Set(steps)];
    if (
      uniqueSteps.length < 2 ||
      uniqueSteps.length > 4 ||
      uniqueSteps.some((step) => !ALLOWED_STEPS.includes(step))
    ) {
      return res.status(400).json({
        message: `steps must contain 2-4 unique values from: ${ALLOWED_STEPS.join(', ')}`
      });
    }

    const workflow = await Workflow.create({ name, steps: uniqueSteps });
    return res.status(201).json(workflow);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function getWorkflows(_req, res) {
  try {
    const workflows = await Workflow.find().sort({ createdAt: -1 });
    return res.json(workflows);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = {createWorkflow, getWorkflows};