const FeedPost = require('../models/FeedPost');

exports.getPosts = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = { active: true };
    if (type) filter.type = type;
    const posts = await FeedPost.find(filter)
      .populate('postedBy', 'name rollNumber branch')
      .populate('comments.commentedBy', 'name rollNumber')
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(posts);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.createPost = async (req, res) => {
  try {
    const { type, title, body, meta } = req.body;
    const post = await FeedPost.create({ type, title, body, meta: meta || {}, postedBy: req.user._id });
    const populated = await post.populate('postedBy', 'name rollNumber branch');
    res.status(201).json(populated);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.likePost = async (req, res) => {
  try {
    const post = await FeedPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    const liked = post.likes.includes(req.user._id);
    if (liked) post.likes.pull(req.user._id);
    else post.likes.push(req.user._id);
    await post.save();
    res.json({ likes: post.likes.length, liked: !liked });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const post = await FeedPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    post.comments.push({ text, commentedBy: req.user._id });
    await post.save();
    await post.populate('comments.commentedBy', 'name rollNumber');
    res.json(post.comments[post.comments.length - 1]);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await FeedPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    if (post.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      return res.status(403).json({ message: 'Not authorized' });
    post.active = false;
    await post.save();
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};
