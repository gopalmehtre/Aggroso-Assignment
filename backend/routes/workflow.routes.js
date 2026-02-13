const express = require('express');
const { createWorkflow, getWorkflows } = require('../controllers/workflow.controller');

const router = express.Router();

router.post('/workflows', createWorkflow);
router.get('/workflows', getWorkflows);

module.exports = router;
