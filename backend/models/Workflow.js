const mongoose = require('mongoose');

const ALLOWED_STEPS = ['clean', 'summarize', 'keypoints', 'tag'];

const workflowSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100
    },
    steps: {
      type: [String],
      required: true,
      validate: {
        validator(steps) {
          return (
            steps.length >= 2 &&
            steps.length <= 4 &&
            steps.every((step) => ALLOWED_STEPS.includes(step))
          );
        },
        message: 'Steps must include 2-4 valid step types.'
      }
    }
  },
  { timestamps: true }
);

module.exports = {
  Workflow: mongoose.model('Workflow', workflowSchema),
  ALLOWED_STEPS
};
