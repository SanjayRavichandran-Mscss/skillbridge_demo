const db = require('../config/db'); // Adjust path as needed (e.g., to db.js)

// Test endpoint
exports.test = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Interaction controller works successfully"
  });
};





// chatController.js

// GET chat history between two users
exports.getChatHistory = async (req, res) => {
  const { userId1, userId2 } = req.params;

  try {
    const [rows] = await db.query(
      `SELECT id, from_user_id, to_user_id, message, created_at, is_read
       FROM messages 
       WHERE (from_user_id = ? AND to_user_id = ?) 
          OR (from_user_id = ? AND to_user_id = ?)
       ORDER BY created_at ASC
       LIMIT 100`,
      [userId1, userId2, userId2, userId1]
    );

    // Mark messages as read
    await db.query(
      `UPDATE messages SET is_read = 1 
       WHERE from_user_id = ? AND to_user_id = ? AND is_read = 0`,
      [userId2, userId1]
    );

    res.json({
      success: true,
      messages: rows
    });
  } catch (error) {
    console.error("getChatHistory error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST send message
exports.sendMessage = async (req, res) => {
  const { from_user_id, to_user_id, message } = req.body;

  if (!from_user_id || !to_user_id || !message?.trim()) {
    return res.status(400).json({ success: false, message: "Invalid data" });
  }

  try {
    const [result] = await db.query(
      `INSERT INTO messages (from_user_id, to_user_id, message) VALUES (?, ?, ?)`,
      [from_user_id, to_user_id, message.trim()]
    );

    res.json({
      success: true,
      message_id: result.insertId,
      message_data: {
        id: result.insertId,
        from_user_id: parseInt(from_user_id),
        to_user_id: parseInt(to_user_id),
        message: message.trim(),
        created_at: new Date().toISOString(),
        is_read: 0
      }
    });
  } catch (error) {
    console.error("sendMessage error:", error);
    res.status(500).json({ success: false, message: "Failed to send" });
  }
};






// GET /interaction/availability/:mentorId
exports.getMentorAvailability = async (req, res) => {
  const { mentorId } = req.params;

  try {
    // Validate mentor exists
    const [mentorCheck] = await db.query(`SELECT id FROM auth WHERE id = ?`, [mentorId]);
    if (mentorCheck.length === 0) {
      return res.status(404).json({ success: false, message: "Mentor not found" });
    }

    // Generate next 14 days
    const slots = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];

      // Get booked slots for this date
      const [booked] = await db.query(
        `SELECT TIME_FORMAT(booked_time, '%l:%i %p') as time 
         FROM booked_sessions 
         WHERE mentor_id = ? AND booked_date = ?`,
        [mentorId, dateStr]
      );

      const bookedTimes = booked.map(b => b.time);

      // Standard available times (customize per mentor later if needed)
      const allTimes = [
        "09:00 AM", "10:00 AM", "11:00 AM",
        "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"
      ];

      const available = allTimes.filter(t => !bookedTimes.includes(t));

      if (available.length > 0) {
        slots.push({
          date: dateStr,
          day: date.toLocaleDateString('en-US', { weekday: 'long' }),
          month_day: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          available_slots: available.map(time => ({ time, available: true }))
        });
      }
    }

    res.json({
      success: true,
      mentor_id: parseInt(mentorId),
      total_days_with_slots: slots.length,
      slots
    });

  } catch (error) {
    console.error("getMentorAvailability error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /interaction/book
exports.bookSession = async (req, res) => {
  const { learner_id, mentor_id, date, time } = req.body;

  if (!learner_id || !mentor_id || !date || !time) {
    return res.status(400).json({ success: false, message: "All fields required" });
  }

  try {
    // Start transaction
    await db.query('START TRANSACTION');

    // Check if slot is still available
    const [existing] = await db.query(
      `SELECT id FROM booked_sessions 
       WHERE mentor_id = ? AND booked_date = ? AND booked_time = ? 
       FOR UPDATE`,
      [mentor_id, date, time]
    );

    if (existing.length > 0) {
      await db.query('ROLLBACK');
      return res.status(409).json({
        success: false,
        message: "This slot was just booked by someone else!"
      });
    }

    // Get mentor's required credits
    const [mentor] = await db.query(
      `SELECT required_credits FROM user_skill WHERE user_id = ?`,
      [mentor_id]
    );

    if (mentor.length === 0) {
      await db.query('ROLLBACK');
      return res.status(404).json({ success: false, message: "Mentor profile not found" });
    }

    const cost = mentor[0].required_credits || 0;

    // Check learner has enough credits
    const [learner] = await db.query(
      `SELECT my_credits FROM user_skill WHERE user_id = ? FOR UPDATE`,
      [learner_id]
    );

    if (learner.length === 0 || learner[0].my_credits < cost) {
      await db.query('ROLLBACK');
      return res.status(400).json({
        success: false,
        message: "Insufficient credits"
      });
    }

    // Deduct credits from learner
    await db.query(
      `UPDATE user_skill SET my_credits = my_credits - ? WHERE user_id = ?`,
      [cost, learner_id]
    );

    // Add credits to mentor
    await db.query(
      `UPDATE user_skill SET my_credits = my_credits + ? WHERE user_id = ?`,
      [cost, mentor_id]
    );

    // Create booking
    const [result] = await db.query(
      `INSERT INTO booked_sessions 
       (learner_id, mentor_id, booked_date, booked_time, status, cost) 
       VALUES (?, ?, ?, ?, 'confirmed', ?)`,
      [learner_id, mentor_id, date, time, cost]
    );

    await db.query('COMMIT');

    res.json({
      success: true,
      booking_id: result.insertId,
      message: "Session booked successfully!",
      details: {
        mentor_id,
        learner_id,
        date,
        time,
        cost,
        xp_earned: 150
      }
    });

  } catch (error) {
    await db.query('ROLLBACK');
    console.error("bookSession error:", error);
    res.status(500).json({ success: false, message: "Booking failed" });
  }
};