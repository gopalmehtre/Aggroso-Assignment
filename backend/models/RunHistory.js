const mongoose = require('mongoose');

const runHistorySchema = new mongoose.Schema(
  {
    workflowId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Workflow',
      required: true
    },
    workflowName: {
      type: String,
      required: true
    },
    inputText: {
      type: String,
      required: true
    },
    steps: {
      type: [String],
      required: true
    },
    outputs: {
      type: [
        {
          step: String,
          output: String
        }
      ],
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('RunHistory', runHistorySchema);
