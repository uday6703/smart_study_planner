const express = require('express');
const router = express.Router();
const Plan = require('../models/Plan');
const Subject = require('../models/Subject');

// Generate and save a study plan
router.post('/generate', async (req, res) => {
  try {
    const { userId, totalTime } = req.body;
    const subjects = await Subject.find({ userId });
    if (!subjects.length) return res.status(400).json({ error: 'No subjects found' });

    // Use difficulty or weightage for allocation
    const totalWeight = subjects.reduce((sum, s) => sum + (s.weightage || s.difficulty), 0);
    const planSubjects = subjects.map(s => ({
      subjectId: s._id,
      allocatedTime: ((s.weightage || s.difficulty) / totalWeight) * totalTime
    }));

    const plan = new Plan({ userId, totalTime, subjects: planSubjects });
    await plan.save();
    res.json(plan);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get plans (optionally by user)
router.get('/', async (req, res) => {
  try {
    const plans = await Plan.find({ userId: req.query.userId }).populate('subjects.subjectId');
    res.json(plans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
