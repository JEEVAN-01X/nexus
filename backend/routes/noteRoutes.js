const express = require('express');
const router = express.Router();
const { getNotes, getNoteById, createNote, likeNote, incrementDownload, deleteNote } = require('../controllers/noteController');
const { protect } = require('../middleware/auth');

router.get('/', getNotes);
router.get('/:id', getNoteById);
router.post('/', protect, createNote);
router.put('/:id/like', protect, likeNote);
router.put('/:id/download', protect, incrementDownload);
router.delete('/:id', protect, deleteNote);

module.exports = router;
