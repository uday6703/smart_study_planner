const mongoose = require('mongoose');

const PlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  totalTime: { type: Number, required: true },
  subjects: [
    {
      subjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
      allocatedTime: { type: Number, required: true }
    }
  ],
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Plan', PlanSchema);
