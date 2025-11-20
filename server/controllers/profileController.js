// controllers/profileController.js
const db = require('../config/db'); // Adjust path as needed (e.g., to db.js)

// Test endpoint
exports.test = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile controller works successfully"
  });
};

// Get all skills
exports.getSkills = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, skill_name FROM skill ORDER BY skill_name ASC");
    
    res.status(200).json({
      success: true,
      skills: rows
    });

  } catch (error) {
    console.error("Error in getSkills:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};



exports.createUserSkill = async (req, res) => {
  const { user_id, teach_skills, learn_skills, availability, about_me, required_credits = 0 } = req.body;

  try {
    // Validate required fields
    if (!user_id || !teach_skills || !Array.isArray(teach_skills) || teach_skills.length === 0 ||
        !learn_skills || !Array.isArray(learn_skills) || learn_skills.length === 0) {
      return res.status(400).json({
        success: false,
        message: "user_id, teach_skills (array), and learn_skills (array) are required and cannot be empty"
      });
    }

    if (required_credits < 0 || required_credits > 1000) {
      return res.status(400).json({
        success: false,
        message: "required_credits must be between 0 and 1000"
      });
    }

    // Check if user exists
    const [userRows] = await db.query("SELECT id FROM auth WHERE id = ?", [user_id]);
    if (userRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Validate teach skills exist
    for (const skillId of teach_skills) {
      const [teachRows] = await db.query("SELECT id FROM skill WHERE id = ?", [skillId]);
      if (teachRows.length === 0) {
        return res.status(400).json({
          success: false,
          message: `Invalid teach_skill_id: ${skillId}`
        });
      }
    }

    // Validate learn skills exist
    for (const skillId of learn_skills) {
      const [learnRows] = await db.query("SELECT id FROM skill WHERE id = ?", [skillId]);
      if (learnRows.length === 0) {
        return res.status(400).json({
          success: false,
          message: `Invalid learn_skill_id: ${skillId}`
        });
      }
    }

    // Insert into user_skill with required_credits
    const [result] = await db.query(
      `INSERT INTO user_skill 
       (user_id, teach_skills_json, learn_skills_json, availability, about_me, required_credits) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [user_id, JSON.stringify(teach_skills), JSON.stringify(learn_skills), availability, about_me, required_credits]
    );

    res.status(201).json({
      success: true,
      message: "Profile created successfully",
      user_skill_id: result.insertId
    });

  } catch (error) {
    console.error("Error in createUserSkill:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};


exports.getUserProfile = async (req, res) => {
  const { userId } = req.params;

  try {
    const [rows] = await db.query(`
      SELECT 
        us.id as user_skill_id,
        us.user_id,
        us.availability,
        us.about_me,
        us.required_credits,
        us.created_at,
        us.teach_skills_json,
        us.learn_skills_json,
        a.full_name as user_full_name,
        a.email as user_email
      FROM user_skill us
      LEFT JOIN auth a ON us.user_id = a.id
      WHERE us.user_id = ?
      ORDER BY us.updated_at DESC
      LIMIT 1
    `, [userId]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Profile not found"
      });
    }

    const profile = rows[0];
    let teachSkills = [];
    let learnSkills = [];

    try {
      teachSkills = profile.teach_skills_json ? JSON.parse(profile.teach_skills_json) : [];
      learnSkills = profile.learn_skills_json ? JSON.parse(profile.learn_skills_json) : [];
    } catch (parseErr) {
      console.error("JSON parse error:", parseErr);
      teachSkills = [];
      learnSkills = [];
    }

    console.log(`Profile fetched for user: ${userId}`);

    res.status(200).json({
      success: true,
      profile: {
        user_id: profile.user_id,
        user_full_name: profile.user_full_name,
        user_email: profile.user_email,
        teach_skills: teachSkills,
        learn_skills: learnSkills,
        availability: profile.availability,
        about_me: profile.about_me,
        required_credits: parseInt(profile.required_credits) || 0,
        created_at: profile.created_at
      }
    });

  } catch (error) {
    console.error("Error in getUserProfile:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};


exports.updateUserProfile = async (req, res) => {
  const { userId } = req.params;
  const { teach_skills, learn_skills, availability, about_me, required_credits } = req.body;

  try {
    // Find the user_skill_id
    const [userSkillRows] = await db.query("SELECT id FROM user_skill WHERE user_id = ? LIMIT 1", [userId]);
    if (userSkillRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Profile not found"
      });
    }

    const user_skill_id = userSkillRows[0].id;

    // Validate required_credits if provided
    if (required_credits !== undefined) {
      const credits = parseInt(required_credits);
      if (isNaN(credits) || credits < 0 || credits > 1000) {
        return res.status(400).json({
          success: false,
          message: "required_credits must be a number between 0 and 1000"
        });
      }
    }

    // Validate skills if provided
    if (teach_skills && Array.isArray(teach_skills)) {
      for (const skillId of teach_skills) {
        const [teachRows] = await db.query("SELECT id FROM skill WHERE id = ?", [skillId]);
        if (teachRows.length === 0) {
          return res.status(400).json({
            success: false,
            message: `Invalid teach_skill_id: ${skillId}`
          });
        }
      }
    }

    if (learn_skills && Array.isArray(learn_skills)) {
      for (const skillId of learn_skills) {
        const [learnRows] = await db.query("SELECT id FROM skill WHERE id = ?", [skillId]);
        if (learnRows.length === 0) {
          return res.status(400).json({
            success: false,
            message: `Invalid learn_skill_id: ${skillId}`
          });
        }
      }
    }

    // Build update query
    const updateFields = [];
    const updateValues = [];

    if (teach_skills !== undefined) {
      updateFields.push("teach_skills_json = ?");
      updateValues.push(JSON.stringify(teach_skills));
    }
    if (learn_skills !== undefined) {
      updateFields.push("learn_skills_json = ?");
      updateValues.push(JSON.stringify(learn_skills));
    }
    if (availability !== undefined) {
      updateFields.push("availability = ?");
      updateValues.push(availability);
    }
    if (about_me !== undefined) {
      updateFields.push("about_me = ?");
      updateValues.push(about_me);
    }
    if (required_credits !== undefined) {
      updateFields.push("required_credits = ?");
      updateValues.push(parseInt(required_credits));
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields to update"
      });
    }

    const updateQuery = `UPDATE user_skill SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
    const finalParams = [...updateValues, user_skill_id];

    const [result] = await db.query(updateQuery, finalParams);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Profile update failed"
      });
    }

    // Fetch updated profile to return
    const [updatedRows] = await db.query(`
      SELECT 
        us.teach_skills_json,
        us.learn_skills_json,
        us.availability,
        us.about_me,
        us.required_credits
      FROM user_skill us
      WHERE us.id = ?
    `, [user_skill_id]);

    let updatedTeach = [];
    let updatedLearn = [];
    try {
      updatedTeach = updatedRows[0].teach_skills_json ? JSON.parse(updatedRows[0].teach_skills_json) : [];
      updatedLearn = updatedRows[0].learn_skills_json ? JSON.parse(updatedRows[0].learn_skills_json) : [];
    } catch (e) {
      console.error("JSON parse error on update:", e);
    }

    console.log(`Profile updated for user: ${userId}`);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile: {
        teach_skills: updatedTeach,
        learn_skills: updatedLearn,
        availability: updatedRows[0].availability,
        about_me: updatedRows[0].about_me,
        required_credits: parseInt(updatedRows[0].required_credits) || 0
      }
    });

  } catch (error) {
    console.error("Error in updateUserProfile:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};

exports.checkProfileExists = async (req, res) => {
  const { userId } = req.params;

  try {
    const [rows] = await db.query("SELECT id FROM user_skill WHERE user_id = ? LIMIT 1", [userId]);

    const exists = rows.length > 0;

    console.log(`Profile existence check for user ${userId}: ${exists ? 'exists' : 'does not exist'}`);

    res.status(200).json({
      success: true,
      exists: exists
    });

  } catch (error) {
    console.error("Error in checkProfileExists:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};




// controllers/profileController.js
// controllers/profileController.js

exports.getMatchedProfilesForUser = async (req, res) => {
  const { userId } = req.params;

  try {
    // Step 1: Get current user's teach & learn skills
    const [userRows] = await db.query(
      `SELECT teach_skills_json, learn_skills_json 
       FROM user_skill 
       WHERE user_id = ? 
       LIMIT 1`,
      [userId]
    );

    if (userRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Your profile not found. Please complete your skill profile."
      });
    }

    let myTeachSkills = [];
    let myLearnSkills = [];

    try {
      myTeachSkills = userRows[0].teach_skills_json ? JSON.parse(userRows[0].teach_skills_json) : [];
      myLearnSkills = userRows[0].learn_skills_json ? JSON.parse(userRows[0].learn_skills_json) : [];
    } catch (e) {
      return res.status(500).json({
        success: false,
        message: "Invalid skill data in your profile"
      });
    }

    if (myTeachSkills.length === 0 && myLearnSkills.length === 0) {
      return res.status(200).json({
        success: true,
        recommendedLearners: [],
        recommendedMentors: []
      });
    }

    // Helper: Fetch skill_id + skill_name
    const getSkillDetails = async (skillIds) => {
      if (!skillIds || skillIds.length === 0) return [];
      const placeholders = skillIds.map(() => '?').join(',');
      const [rows] = await db.query(
        `SELECT id AS skill_id, skill_name 
         FROM skill 
         WHERE id IN (${placeholders}) 
         ORDER BY skill_name`,
        skillIds
      );
      return rows;
    };

    // Step 2: Find Learners (NO required_credits)
    const learnersQuery = myTeachSkills.length > 0 ? `
      SELECT 
        us.id AS profile_id,
        us.user_id,
        a.full_name,
        a.email,
        us.availability,
        us.about_me,
        us.learn_skills_json
      FROM user_skill us
      JOIN auth a ON us.user_id = a.id
      WHERE us.user_id != ?
        AND JSON_OVERLAPS(us.learn_skills_json, ?)
      LIMIT 30
    ` : null;

    // Step 3: Find Mentors (WITH required_credits)
    const mentorsQuery = myLearnSkills.length > 0 ? `
      SELECT 
        us.id AS profile_id,
        us.user_id,
        a.full_name,
        a.email,
        us.availability,
        us.about_me,
        us.teach_skills_json,
        us.required_credits
      FROM user_skill us
      JOIN auth a ON us.user_id = a.id
      WHERE us.user_id != ?
        AND JSON_OVERLAPS(us.teach_skills_json, ?)
      LIMIT 30
    ` : null;

    const [learners] = learnersQuery 
      ? await db.query(learnersQuery, [userId, JSON.stringify(myTeachSkills)]) 
      : [[]];

    const [mentors] = mentorsQuery 
      ? await db.query(mentorsQuery, [userId, JSON.stringify(myLearnSkills)]) 
      : [[]];

    // Process Recommended Learners (NO required_credits)
    const processedLearners = await Promise.all(
      learners.map(async (learner) => {
        let learnSkillIds = [];
        try {
          learnSkillIds = JSON.parse(learner.learn_skills_json);
        } catch (e) {}

        const learn_skills = await getSkillDetails(learnSkillIds);

        return {
          profile_id: learner.profile_id,
          user_id: learner.user_id,
          full_name: learner.full_name,
          email: learner.email,
          availability: learner.availability,
          about_me: learner.about_me,
          learn_skills
        };
      })
    );

    // Process Recommended Mentors (WITH required_credits)
    const processedMentors = await Promise.all(
      mentors.map(async (mentor) => {
        let teachSkillIds = [];
        try {
          teachSkillIds = JSON.parse(mentor.teach_skills_json);
        } catch (e) {}

        const teach_skills = await getSkillDetails(teachSkillIds);

        return {
          profile_id: mentor.profile_id,
          user_id: mentor.user_id,
          full_name: mentor.full_name,
          email: mentor.email,
          availability: mentor.availability,
          about_me: mentor.about_me,
          required_credits: mentor.required_credits || 0,  // Only here
          teach_skills
        };
      })
    );

    res.status(200).json({
      success: true,
      recommendedLearners: processedLearners,     // No required_credits
      recommendedMentors: processedMentors        // Has required_credits
    });

  } catch (error) {
    console.error("Error in getMatchedProfilesForUser:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};

exports.getMyCredits = async (req, res) => {
  const { userId } = req.params;

  try {
    // Fetch my_credits from user_skill table
    const [rows] = await db.query(
      `SELECT my_credits 
       FROM user_skill 
       WHERE user_id = ? 
       ORDER BY updated_at DESC 
       LIMIT 1`,
      [userId]
    );

    // If no profile found
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User profile not found. Please complete your skill profile first."
      });
    }

    const my_credits = parseInt(rows[0].my_credits) || 0;

    res.status(200).json({
      success: true,
      my_credits
    });

  } catch (error) {
    console.error("Error in getMyCredits:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};





exports.sendMentorInvite = async (req, res) => {
  const { user_id, mentor_id, notes } = req.body;

  try {
    // Validate required fields
    if (!user_id || !mentor_id) {
      return res.status(400).json({
        success: false,
        message: "user_id and mentor_id are required"
      });
    }

    // Prevent self-invite
    if (parseInt(user_id) === parseInt(mentor_id)) {
      return res.status(400).json({
        success: false,
        message: "You cannot send invite to yourself"
      });
    }

    // Check if invite already exists
    const [existing] = await db.query(
      `SELECT id FROM mentor_invite WHERE user_id = ? AND mentor_id = ?`,
      [user_id, mentor_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Invite already sent to this mentor"
      });
    }

    // Fetch required_credits from mentor's user_skill profile
    const [mentorRows] = await db.query(
      `SELECT required_credits FROM user_skill WHERE user_id = ? LIMIT 1`,
      [mentor_id]
    );

    if (mentorRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Mentor profile not found"
      });
    }

    const consumed_credits = mentorRows[0].required_credits || 0;

    // Insert into mentor_invite
    const [result] = await db.query(
      `INSERT INTO mentor_invite 
       (user_id, mentor_id, notes, consumed_credits) 
       VALUES (?, ?, ?, ?)`,
      [user_id, mentor_id, notes || null, consumed_credits]
    );

    res.status(201).json({
      success: true,
      message: "Connection request sent successfully!",
      invite_id: result.insertId
    });

  } catch (error) {
    console.error("Error in sendMentorInvite:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};




// Returns clean array of invite statuses with mentor details
exports.getAllMentorInviteStatus = async (req, res) => {
  const { userId } = req.params;

  try {
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required in URL params"
      });
    }

    const [invites] = await db.query(`
      SELECT 
        mi.mentor_id,
        mi.is_accept,
        mi.created_at,
        a.full_name AS mentor_name,
        a.email AS mentor_email
      FROM mentor_invite mi
      JOIN auth a ON mi.mentor_id = a.id
      WHERE mi.user_id = ?
      ORDER BY mi.created_at DESC
    `, [userId]);

    // Map to clean array (no mentor_id as key)
    const inviteStatus = invites.map(invite => {
      const isAccepted = invite.is_accept === 1;

      return {
        mentor_id: invite.mentor_id,
        mentor_name: invite.mentor_name,
        mentor_email: invite.mentor_email,
        status: isAccepted ? "accepted" : "pending",
        message: isAccepted 
          ? "Connection Accepted " 
          : "Invitation Sent – Awaiting Response "
      };
    });

    res.status(200).json({
      success: true,
      inviteStatus // Clean array now!
    });

  } catch (error) {
    console.error("Error in getAllMentorInviteStatus:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};



// Mentor (user_id) invites a Learner (learner_id) to teach them
exports.sendLearnerInvite = async (req, res) => {
  const { user_id, learner_id, notes } = req.body;

  try {
    // Validation
    if (!user_id || !learner_id) {
      return res.status(400).json({
        success: false,
        message: "user_id (mentor) and learner_id are required"
      });
    }

    if (parseInt(user_id) === parseInt(learner_id)) {
      return res.status(400).json({
        success: false,
        message: "You cannot invite yourself"
      });
    }

    // Prevent duplicate invite
    const [existing] = await db.query(
      `SELECT id FROM learner_invite WHERE user_id = ? AND learner_id = ?`,
      [user_id, learner_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: "You have already sent an invite to this learner"
      });
    }

    // IMPORTANT: Fetch required_credits from the MENTOR's profile (user_id)
    // Because the mentor sets how many credits they require per hour
    const [mentorRows] = await db.query(
      `SELECT required_credits FROM user_skill WHERE user_id = ? LIMIT 1`,
      [user_id]  // ← This is the mentor inviting the learner
    );

    if (mentorRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Your mentor profile not found. Please complete your profile."
      });
    }

    const consumed_credits = mentorRows[0].required_credits || 0;

    // Insert into learner_invite
    // user_id = mentor (who is teaching), learner_id = student (who is learning)
    const [result] = await db.query(
      `INSERT INTO learner_invite 
       (user_id, learner_id, notes, consumed_credits) 
       VALUES (?, ?, ?, ?)`,
      [user_id, learner_id, notes || null, consumed_credits]
    );

    res.status(201).json({
      success: true,
      message: "Invitation sent successfully! Learner will pay your rate.",
      data: {
        invite_id: result.insertId,
        consumed_credits: consumed_credits
      }
    });

  } catch (error) {
    console.error("Error in sendLearnerInvite:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};


// For a Learner (userId = learner_id), fetch all mentors who invited them + learner details at top
exports.getReceivedLearnerInvites = async (req, res) => {
  const { userId } = req.params;

  try {
    // First: Get learner's own details
    const [learnerRows] = await db.query(
      `SELECT id, full_name, email FROM auth WHERE id = ? LIMIT 1`,
      [userId]
    );

    if (learnerRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Learner not found"
      });
    }

    const learnerInfo = {
      learner_id: learnerRows[0].id,
      learner_name: learnerRows[0].full_name,
      learner_email: learnerRows[0].email
    };

    // Second: Get all invites received by this learner
    const [invites] = await db.query(`
      SELECT 
        li.id,
        li.user_id AS mentor_id,
        li.notes,
        li.is_accept,
        li.consumed_credits,
        DATE_FORMAT(li.created_at, '%d %b %Y, %l:%i %p') AS created_at,
        a.full_name AS mentor_name,
        a.email AS mentor_email
      FROM learner_invite li
      JOIN auth a ON li.user_id = a.id
      WHERE li.learner_id = ?
      ORDER BY li.created_at DESC
    `, [userId]);

    res.status(200).json({
      success: true,
      learner: learnerInfo,  // ← First key: learner details
      totalInvitesFromMentors: invites.length,
      receivedInvitesFromMEntors: invites
    });

  } catch (error) {
    console.error("Error fetching received learner invites:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch invitations"
    });
  }
};



// GET /profile/mentor/invites/received/:userId
// For a Mentor (userId = mentor_id), fetch all learners who sent them invites
exports.getReceivedMentorInvites = async (req, res) => {
  const { userId } = req.params;

  try {
    // First: Get mentor's own details
    const [mentorRows] = await db.query(
      `SELECT id, full_name, email FROM auth WHERE id = ? LIMIT 1`,
      [userId]
    );

    if (mentorRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Mentor not found"
      });
    }

    const mentorInfo = {
      mentor_id: mentorRows[0].id,
      mentor_name: mentorRows[0].full_name,
      mentor_email: mentorRows[0].email
    };

    // Second: Get all invites received by this mentor
    const [invites] = await db.query(`
      SELECT 
        mi.id,
        mi.user_id AS learner_id,
        mi.notes,
        mi.is_accept,
        mi.consumed_credits,
        DATE_FORMAT(mi.created_at, '%d %b %Y, %l:%i %p') AS created_at,
        a.full_name AS learner_name,
        a.email AS learner_email
      FROM mentor_invite mi
      JOIN auth a ON mi.user_id = a.id
      WHERE mi.mentor_id = ?
      ORDER BY mi.created_at DESC
    `, [userId]);

    res.status(200).json({
      success: true,
      mentor: mentorInfo,                    // First key: current mentor details
      totalInvitesFromLearners: invites.length,
      receivedInvitesFromLearners: invites    // All learners who want to learn from you
    });

  } catch (error) {
    console.error("Error fetching received mentor invites:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch invitations"
    });
  }
};





// Accept or Deny Learner Invite (when learner receives invite from mentor)
exports.updateLearnerInviteStatus = async (req, res) => {
  const { invite_id, is_accept } = req.body; // is_accept: 1 = accept, 0 = deny

  try {
    if (!invite_id || ![0, 1].includes(is_accept)) {
      return res.status(400).json({ success: false, message: "Invalid request" });
    }

    const [result] = await db.query(
      `UPDATE learner_invite SET is_accept = ? WHERE id = ?`,
      [is_accept, invite_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Invite not found" });
    }

    res.status(200).json({
      success: true,
      message: is_accept === 1 ? "Invitation accepted!" : "Invitation denied"
    });
  } catch (error) {
    console.error("Error updating learner invite:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Accept or Deny Mentor Invite (when mentor receives invite from learner)
exports.updateMentorInviteStatus = async (req, res) => {
  const { invite_id, is_accept } = req.body;

  try {
    if (!invite_id || ![0, 1].includes(is_accept)) {
      return res.status(400).json({ success: false, message: "Invalid request" });
    }

    const [result] = await db.query(
      `UPDATE mentor_invite SET is_accept = ? WHERE id = ?`,
      [is_accept, invite_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Invite not found" });
    }

    res.status(200).json({
      success: true,
      message: is_accept === 1 ? "Invitation accepted!" : "Invitation denied"
    });
  } catch (error) {
    console.error("Error updating mentor invite:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};





// GET /profile/learner/invite/status/:mentorId/:learnerId
exports.getLearnerInviteStatus = async (req, res) => {
  const { mentorId, learnerId } = req.params;  // ← Fixed: was req.paramsPRES

  try {
    const [rows] = await db.query(
      `SELECT is_accept FROM learner_invite WHERE user_id = ? AND learner_id = ? LIMIT 1`,
      [mentorId, learnerId]
    );

    if (rows.length === 0) {
      return res.status(200).json({ success: true, exists: false, is_accept: null });
    }

    res.status(200).json({
      success: true,
      exists: true,
      is_accept: rows[0].is_accept
    });
  } catch (error) {
    console.error("Error checking learner invite status:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// GET /profile/mentor/invite/status/:learnerId/:mentorId
exports.getMentorInviteStatus = async (req, res) => {
  const { learnerId, mentorId } = req.params;  // ← Fixed: was req.paramsPRES

  try {
    const [rows] = await db.query(
      `SELECT is_accept FROM mentor_invite WHERE user_id = ? AND mentor_id = ? LIMIT 1`,
      [learnerId, mentorId]
    );

    if (rows.length === 0) {
      return res.status(200).json({ success: true, exists: false, is_accept: null });
    }

    res.status(200).json({
      success: true,
      exists: true,
      is_accept: rows[0].is_accept  // null = pending, 1 = accepted, 0 = denied
    });
  } catch (error) {
    console.error("Error checking mentor invite status:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};





exports.getMyCredits = async (req, res) => {
  const { userId } = req.params;

  try {
    // 1. Fetch base my_credits from user_skill
    const [skillRows] = await db.query(
      `SELECT my_credits FROM user_skill WHERE user_id = ? ORDER BY updated_at DESC LIMIT 1`,
      [userId]
    );

    if (skillRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Profile not found"
      });
    }

    let baseCredits = parseInt(skillRows[0].my_credits) || 0;

    // 2. Deduct consumed credits from BOTH tables where user paid (is_accept = 1)
    const [learnerDeducted] = await db.query(
      `SELECT COALESCE(SUM(consumed_credits), 0) as total 
       FROM learner_invite 
       WHERE learner_id = ? AND is_accept = 1`,
      [userId]
    );

    const [mentorDeducted] = await db.query(
      `SELECT COALESCE(SUM(consumed_credits), 0) as total 
       FROM mentor_invite 
       WHERE user_id = ? AND is_accept = 1`,
      [userId]
    );

    const totalDeducted = 
      parseInt(learnerDeducted[0].total) + 
      parseInt(mentorDeducted[0].total);

    const finalCredits = baseCredits - totalDeducted;

    // 3. Fetch transaction history (earned + spent)
    const [learnerHistory] = await db.query(
      `SELECT 'paid' as type, li.id, li.user_id as mentor_id, a.full_name as mentor_name, li.notes, li.consumed_credits as amount, li.created_at
       FROM learner_invite li
       JOIN auth a ON li.user_id = a.id
       WHERE li.learner_id = ? AND li.is_accept = 1`,
      [userId]
    );

    const [mentorHistory] = await db.query(
      `SELECT 'paid' as type, mi.id, mi.mentor_id, a.full_name as mentor_name, mi.notes, mi.consumed_credits as amount, mi.created_at
       FROM mentor_invite mi
       JOIN auth a ON mi.mentor_id = a.id
       WHERE mi.user_id = ? AND mi.is_accept = 1`,
      [userId]
    );

    const [earnedHistory] = await db.query(
      `SELECT 'earned' as type, mi.id, mi.user_id as learner_id, a.full_name as learner_name, mi.notes, mi.consumed_credits as amount, mi.created_at
       FROM mentor_invite mi
       JOIN auth a ON mi.user_id = a.id
       WHERE mi.mentor_id = ? AND mi.is_accept = 1`,
      [userId]
    );

    const history = [...learnerHistory, ...mentorHistory, ...earnedHistory]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const totalEarned = earnedHistory.reduce((sum, h) => sum + parseInt(h.amount), 0);

    res.status(200).json({
      success: true,
      my_credits: finalCredits,
      base_credits: baseCredits,
      total_deducted: totalDeducted,
      total_earned: totalEarned,
      history
    });

  } catch (error) {
    console.error("Error in getMyCredits:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};




// profileController.js - Updated getMyLearners (covers BOTH invite tables)
exports.getMyLearners = async (req, res) => {
  const { userId } = req.params;
  const mentorId = parseInt(userId);

  if (isNaN(mentorId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID"
    });
  }

  try {
    // Step 1: Fetch accepted learners from BOTH tables
    const [fromLearnerInvite] = await db.query(
      `SELECT learner_id AS student_id, notes, consumed_credits, created_at, 'learner_invite' AS source
       FROM learner_invite 
       WHERE user_id = ? AND is_accept = 1`,
      [mentorId]
    );

    const [fromMentorInvite] = await db.query(
      `SELECT user_id AS student_id, notes, consumed_credits, created_at, 'mentor_invite' AS source
       FROM mentor_invite 
       WHERE mentor_id = ? AND is_accept = 1`,
      [mentorId]
    );

    // Combine both sources
    const allInvites = [...fromLearnerInvite, ...fromMentorInvite];

    if (allInvites.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No learners yet",
        total_learners: 0,
        learners: [],
        mentor: null
      });
    }

    // Extract unique student IDs
    const studentIds = [...new Set(allInvites.map(i => i.student_id))];

    // Step 2: Fetch student details from auth table
    const [studentUsers] = await db.query(
      `SELECT id, full_name, email FROM auth WHERE id IN (?)`,
      [studentIds]
    );

    // Step 3: Fetch mentor's current profile (user_skill)
    const [mentorProfile] = await db.query(
      `SELECT availability, about_me, required_credits, learn_skills_json 
       FROM user_skill 
       WHERE user_id = ?`,
      [mentorId]
    );

    let mentorInfo = null;
    let learnSkills = [];

    if (mentorProfile.length > 0) {
      const learnJson = mentorProfile[0].learn_skills_json 
        ? JSON.parse(mentorProfile[0].learn_skills_json)
        : [];

      if (learnJson.length > 0) {
        const [skillRows] = await db.query(
          `SELECT id, skill_name FROM skill WHERE id IN (?)`,
          [learnJson]
        );
        learnSkills = skillRows.map(s => ({ id: s.id, skill_name: s.skill_name }));
      }

      mentorInfo = {
        availability: mentorProfile[0].availability || null,
        about_me: mentorProfile[0].about_me || null,
        required_credits: mentorProfile[0].required_credits || 0,
        learn_skills: learnSkills
      };
    }

    // Step 4: Build final learners list
    const learners = allInvites.map(invite => {
      const student = studentUsers.find(u => u.id === invite.student_id) || {};
      return {
        learner_id: invite.student_id,
        full_name: student.full_name || "Unknown User",
        email: student.email || "N/A",
        notes: invite.notes || null,
        consumed_credits: invite.consumed_credits || 0,
        booked_at: invite.created_at,
        source_table: invite.source // optional: for debugging/admin
      };
    });

    // Optional: Sort by most recent booking
    learners.sort((a, b) => new Date(b.booked_at) - new Date(a.booked_at));

    res.status(200).json({
      success: true,
      total_learners: learners.length,
      mentor: mentorInfo,
      learners
    });

  } catch (error) {
    console.error("Error in getMyLearners:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// profileController.js - Updated getMyMentors (covers BOTH invite tables)
exports.getMyMentors = async (req, res) => {
  const { userId } = req.params;
  const learnerId = parseInt(userId);

  if (isNaN(learnerId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID"
    });
  }

  try {
    // Step 1: Fetch accepted mentors from BOTH tables
    const [fromMentorInvite] = await db.query(
      `SELECT mentor_id AS mentor_id, notes, consumed_credits, created_at, 'mentor_invite' AS source
       FROM mentor_invite 
       WHERE user_id = ? AND is_accept = 1`,
      [learnerId]
    );

    const [fromLearnerInvite] = await db.query(
      `SELECT user_id AS mentor_id, notes, consumed_credits, created_at, 'learner_invite' AS source
       FROM learner_invite 
       WHERE learner_id = ? AND is_accept = 1`,
      [learnerId]
    );

    // Combine results from both tables
    const allInvites = [...fromMentorInvite, ...fromLearnerInvite];

    if (allInvites.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No mentors yet",
        total_mentors: 0,
        mentors: []
      });
    }

    // Extract unique mentor IDs
    const mentorIds = [...new Set(allInvites.map(i => i.mentor_id))];

    // Step 2: Fetch mentor user details
    const [mentorUsers] = await db.query(
      `SELECT id, full_name, email FROM auth WHERE id IN (?)`,
      [mentorIds]
    );

    // Step 3: Fetch mentor profiles from user_skill
    const [mentorProfiles] = await db.query(
      `SELECT user_id, availability, about_me, required_credits, teach_skills_json 
       FROM user_skill 
       WHERE user_id IN (?)`,
      [mentorIds]
    );

    // Step 4: Build final mentor list with resolved teach skills
    const mentors = [];

    for (const invite of allInvites) {
      const mentorUser = mentorUsers.find(u => u.id === invite.mentor_id) || {};
      const profile = mentorProfiles.find(p => p.user_id === invite.mentor_id);

      let teachSkills = [];
      if (profile?.teach_skills_json) {
        const teachJson = JSON.parse(profile.teach_skills_json);
        if (teachJson.length > 0) {
          const [skillRows] = await db.query(
            `SELECT id, skill_name FROM skill WHERE id IN (?)`,
            [teachJson]
          );
          teachSkills = skillRows.map(s => ({
            id: s.id,
            skill_name: s.skill_name
          }));
        }
      }

      mentors.push({
        mentor_id: invite.mentor_id,
        full_name: mentorUser.full_name || "Unknown",
        email: mentorUser.email || "N/A",
        notes: invite.notes || null,
        consumed_credits: invite.consumed_credits || 0,
        booked_at: invite.created_at,
        source_table: invite.source, // optional: for debugging
        mentor_profile: {
          availability: profile?.availability || null,
          about_me: profile?.about_me || null,
          required_credits: profile?.required_credits || 0,
          teach_skills: teachSkills
        }
      });
    }

    // Sort by most recent booking
    mentors.sort((a, b) => new Date(b.booked_at) - new Date(a.booked_at));

    res.status(200).json({
      success: true,
      learner_user_id: learnerId,
      total_mentors: mentors.length,
      mentors
    });

  } catch (error) {
    console.error("Error in getMyMentors:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};