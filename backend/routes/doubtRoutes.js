// doubtRoutes.js
const express = require('express');
const router = express.Router();
const { getDoubts, getDoubtById, createDoubt, addAnswer, acceptAnswer, upvoteAnswer } = require('../controllers/doubtController');
const { protect } = require('../middleware/auth');

router.get('/', getDoubts);
router.get('/:id', getDoubtById);
router.post('/', protect, createDoubt);
router.post('/:id/answers', protect, addAnswer);
router.put('/:id/answers/:answerId/accept', protect, acceptAnswer);
router.put('/:id/answers/:answerId/upvote', protect, upvoteAnswer);

module.exports = router;
