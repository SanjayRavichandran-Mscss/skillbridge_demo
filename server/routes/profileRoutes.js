// routes/profileRoutes.js
const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController'); // Adjust path as needed

// GET /profile/test - Test endpoint
router.get('/test', profileController.test);

// GET /profile/skills - Fetch all skills
router.get('/skills', profileController.getSkills);

// POST /profile/user-skill - Create user skill profile
router.post('/user-skill', profileController.createUserSkill);

// GET /profile/user/:userId - Fetch user profile
router.get('/user/:userId', profileController.getUserProfile);

// PUT /profile/user/:userId - Update user profile
router.put('/user/:userId', profileController.updateUserProfile);


router.get('/exists/:userId', profileController.checkProfileExists);

// NEW: Get recommended learners & mentors for a user
router.get('/matches/:userId', profileController.getMatchedProfilesForUser);


router.get('/my-credits/:userId', profileController.getMyCredits);


router.post('/invite/mentor', profileController.sendMentorInvite);

router.get('/invites/status/:userId', profileController.getAllMentorInviteStatus);

router.post('/invite/learner', profileController.sendLearnerInvite);

router.get('/learner/invites/received/:userId', profileController.getReceivedLearnerInvites);

// Get all invites received by a mentor (learners wanting to learn from this mentor)
router.get('/mentor/invites/received/:userId', profileController.getReceivedMentorInvites);

router.post('/invite/learner/status', profileController.updateLearnerInviteStatus);
router.post('/invite/mentor/status', profileController.updateMentorInviteStatus);


router.get('/learner/invite/status/:mentorId/:learnerId', profileController.getLearnerInviteStatus);


router.get('/mentor/invite/status/:learnerId/:mentorId', profileController.getMentorInviteStatus);

router.get('/my-credits/:userId', profileController.getMyCredits);


router.get('/my-learners/:userId', profileController.getMyLearners);


router.get('/my-mentors/:userId', profileController.getMyMentors);

module.exports = router;