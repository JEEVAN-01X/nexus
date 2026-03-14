const Note = require('../models/Note');
const User = require('../models/User');

exports.getNotes = async (req, res) => {
  try {
    const { branch, semester, subject, type, search } = req.query;
    const filter = {};
    if (branch) filter.branch = branch;
    if (semester) filter.semester = Number(semester);
    if (subject) filter.subject = new RegExp(subject, 'i');
    if (type) filter.type = type;
    if (search) filter.$text = { $search: search };
    const notes = await Note.find(filter)
      .populate('uploadedBy', 'name rollNumber branch')
      .sort({ createdAt: -1 });
    res.json(notes);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id)
      .populate('uploadedBy', 'name rollNumber branch semester');
    if (!note) return res.status(404).json({ message: 'Not found' });
    res.json(note);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.createNote = async (req, res) => {
  try {
    const { title, description, subject, branch, semester, type, fileUrl, fileType, tags } = req.body;
    const note = await Note.create({
      title, description, subject, branch, semester, type, fileUrl, fileType,
      tags: tags || [], uploadedBy: req.user._id
    });
    await User.findByIdAndUpdate(req.user._id, { $inc: { reputation: 5 } });
    const populated = await note.populate('uploadedBy', 'name rollNumber branch');
    res.status(201).json(populated);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.likeNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Not found' });
    const liked = note.likes.includes(req.user._id);
    if (liked) note.likes.pull(req.user._id);
    else note.likes.push(req.user._id);
    await note.save();
    res.json({ likes: note.likes.length, liked: !liked });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.incrementDownload = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id,
      { $inc: { downloads: 1 } }, { new: true });
    res.json({ downloads: note.downloads });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: 'Not found' });
    if (note.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      return res.status(403).json({ message: 'Not authorized' });
    await note.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};
