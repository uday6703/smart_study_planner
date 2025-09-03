const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  name: { type: String, required: true },
  difficulty: { type: Number, required: true },
  weightage: { type: Number, required: false }
});

module.exports = mongoose.model('Subject', SubjectSchema);
