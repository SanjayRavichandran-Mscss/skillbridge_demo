// routes/profileRoutes.js
const express = require('express');
const router = express.Router();
const interactionController = require('../controllers/interactionController'); // Adjust path as needed

// GET /profile/test - Test endpoint
router.get('/test', interactionController.test);

// Get chat between two users
router.get('/history/:userId1/:userId2', interactionController.getChatHistory);

// Send message
router.post('/send', interactionController.sendMessage);

// Get mentor's available slots
router.get('/availability/:mentorId', interactionController.getMentorAvailability);

// Book a session
router.post('/book', interactionController.bookSession);

module.exports = router;