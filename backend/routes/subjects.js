const express = require('express');
const router = express.Router();
const Subject = require('../models/Subject');

// Get all subjects (optionally by user)
router.get('/', async (req, res) => {
  try {
    const subjects = await Subject.find({ userId: req.query.userId });
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a subject
router.post('/', async (req, res) => {
  try {
    const { userId, name, difficulty, weightage } = req.body;
    const subject = new Subject({ userId, name, difficulty, weightage });
    await subject.save();
    res.json(subject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Edit a subject
router.put('/:id', async (req, res) => {
  try {
    const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(subject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a subject
router.delete('/:id', async (req, res) => {
  try {
    await Subject.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Subject deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
