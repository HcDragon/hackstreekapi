const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController');

// Generate music track
router.post('/generate', musicController.generateMusic);

// Get generated tracks
router.get('/tracks', musicController.getTracks);

// Get specific track
router.get('/tracks/:id', musicController.getTrack);

// Delete track
router.delete('/tracks/:id', musicController.deleteTrack);

// Download track
router.get('/tracks/:id/download', musicController.downloadTrack);

// Stream track
router.get('/tracks/:id/stream', musicController.streamTrack);

module.exports = router;