const Doubt = require('../models/Doubt');
const User = require('../models/User');

exports.getDoubts = async (req, res) => {
  try {
    const { branch, semester, subject, solved, search } = req.query;
    const filter = {};
    if (branch) filter.branch = branch;
    if (semester) filter.semester = Number(semester);
    if (subject) filter.subject = new RegExp(subject, 'i');
    if (solved !== undefined) filter.solved = solved === 'true';
    if (search) filter.$text = { $search: search };
    const doubts = await Doubt.find(filter)
      .populate('askedBy', 'name rollNumber branch')
      .populate('answers.answeredBy', 'name rollNumber')
      .sort({ createdAt: -1 });
    res.json(doubts);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getDoubtById = async (req, res) => {
  try {
    const doubt = await Doubt.findByIdAndUpdate(req.params.id,
      { $inc: { views: 1 } }, { new: true })
      .populate('askedBy', 'name rollNumber branch semester')
      .populate('answers.answeredBy', 'name rollNumber branch');
    if (!doubt) return res.status(404).json({ message: 'Not found' });
    res.json(doubt);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.createDoubt = async (req, res) => {
  try {
    const { title, body, subject, branch, semester, tags } = req.body;
    const doubt = await Doubt.create({
      title, body, subject, branch: branch || req.user.branch,
      semester: semester || req.user.semester,
      tags: tags || [], askedBy: req.user._id
    });
    const populated = await doubt.populate('askedBy', 'name rollNumber branch');
    res.status(201).json(populated);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.addAnswer = async (req, res) => {
  try {
    const { text } = req.body;
    const doubt = await Doubt.findById(req.params.id);
    if (!doubt) return res.status(404).json({ message: 'Not found' });
    doubt.answers.push({ text, answeredBy: req.user._id });
    await doubt.save();
    await User.findByIdAndUpdate(req.user._id, { $inc: { reputation: 3 } });
    await doubt.populate('answers.answeredBy', 'name rollNumber branch');
    res.json(doubt);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.acceptAnswer = async (req, res) => {
  try {
    const doubt = await Doubt.findById(req.params.id);
    if (!doubt) return res.status(404).json({ message: 'Not found' });
    if (doubt.askedBy.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Only asker can accept' });
    doubt.answers.forEach(a => a.isAccepted = a._id.toString() === req.params.answerId);
    doubt.solved = true;
    await doubt.save();
    res.json(doubt);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.upvoteAnswer = async (req, res) => {
  try {
    const doubt = await Doubt.findById(req.params.id);
    if (!doubt) return res.status(404).json({ message: 'Not found' });
    const answer = doubt.answers.id(req.params.answerId);
    if (!answer) return res.status(404).json({ message: 'Answer not found' });
    const upvoted = answer.upvotes.includes(req.user._id);
    if (upvoted) answer.upvotes.pull(req.user._id);
    else answer.upvotes.push(req.user._id);
    await doubt.save();
    res.json({ upvotes: answer.upvotes.length, upvoted: !upvoted });
  } catch (e) { res.status(500).json({ message: e.message }); }
};
