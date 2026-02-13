const express = require('express');
const { executeWorkflow, getRuns } = require('../controllers/run.controller');

const router = express.Router();

router.post('/run/:workflowId', executeWorkflow);
router.get('/runs', getRuns);

module.exports = router;
