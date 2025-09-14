const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { requireDoctor, requireDoctorOrAdmin } = require('../middleware/auth');

const router = express.Router();

// Get doctor's appointments
router.get('/my-appointments', requireDoctor, async (req, res) => {
  try {
    const doctorId = req.user.id;
    
    // Get doctor's name first
    const [doctorInfo] = await pool.execute(
      'SELECT name FROM users WHERE id = ? AND role = "doctor"',
      [doctorId]
    );

    if (doctorInfo.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    const doctorName = doctorInfo[0].name;

    // Get appointments for this doctor
    const [appointments] = await pool.execute(`
      SELECT a.id, a.appointment_date, a.appointment_time, a.reason, a.status, 
             a.notes, a.created_at, u.name as patient_name, u.email as patient_email
      FROM appointments a 
      JOIN users u ON a.user_id = u.id 
      WHERE a.doctor_name = ?
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `, [doctorName]);

    res.json(appointments);
  } catch (error) {
    console.error('Get doctor appointments error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get doctor's patients
router.get('/my-patients', requireDoctor, async (req, res) => {
  try {
    const doctorId = req.user.id;
    
    // Get doctor's name first
    const [doctorInfo] = await pool.execute(
      'SELECT name FROM users WHERE id = ? AND role = "doctor"',
      [doctorId]
    );

    if (doctorInfo.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    const doctorName = doctorInfo[0].name;

    // Get unique patients who have appointments with this doctor
    const [patients] = await pool.execute(`
      SELECT DISTINCT u.id, u.name, u.email, 
             COUNT(a.id) as total_appointments,
             MAX(a.appointment_date) as last_appointment,
             SUM(CASE WHEN a.status = 'completed' THEN 1 ELSE 0 END) as completed_appointments
      FROM users u
      JOIN appointments a ON u.id = a.user_id
      WHERE a.doctor_name = ? AND u.role = 'patient'
      GROUP BY u.id, u.name, u.email
      ORDER BY MAX(a.appointment_date) DESC
    `, [doctorName]);

    res.json(patients);
  } catch (error) {
    console.error('Get doctor patients error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get patient's appointment history with this doctor
router.get('/patients/:patientId/appointments', requireDoctor, async (req, res) => {
  try {
    const { patientId } = req.params;
    const doctorId = req.user.id;
    
    // Get doctor's name first
    const [doctorInfo] = await pool.execute(
      'SELECT name FROM users WHERE id = ? AND role = "doctor"',
      [doctorId]
    );

    if (doctorInfo.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    const doctorName = doctorInfo[0].name;

    // Get appointments between this doctor and patient
    const [appointments] = await pool.execute(`
      SELECT a.id, a.appointment_date, a.appointment_time, a.reason, a.status, 
             a.notes, a.created_at, u.name as patient_name, u.email as patient_email
      FROM appointments a 
      JOIN users u ON a.user_id = u.id 
      WHERE a.doctor_name = ? AND a.user_id = ?
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `, [doctorName, patientId]);

    res.json(appointments);
  } catch (error) {
    console.error('Get patient appointments error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update appointment notes (doctors only)
router.patch('/appointments/:id/notes', requireDoctor, [
  body('notes').optional().trim().isLength({ max: 1000 }).withMessage('Notes must be less than 1000 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { notes } = req.body;
    const doctorId = req.user.id;

    // Get doctor's name first
    const [doctorInfo] = await pool.execute(
      'SELECT name FROM users WHERE id = ? AND role = "doctor"',
      [doctorId]
    );

    if (doctorInfo.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    const doctorName = doctorInfo[0].name;

    // Check if appointment belongs to this doctor
    const [appointments] = await pool.execute(
      'SELECT id FROM appointments WHERE id = ? AND doctor_name = ?',
      [id, doctorName]
    );

    if (appointments.length === 0) {
      return res.status(404).json({ error: 'Appointment not found or access denied' });
    }

    // Update appointment notes
    await pool.execute(
      'UPDATE appointments SET notes = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [notes, id]
    );

    res.json({ message: 'Appointment notes updated successfully' });
  } catch (error) {
    console.error('Update appointment notes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get doctor statistics
router.get('/stats', requireDoctor, async (req, res) => {
  try {
    const doctorId = req.user.id;
    
    // Get doctor's name first
    const [doctorInfo] = await pool.execute(
      'SELECT name FROM users WHERE id = ? AND role = "doctor"',
      [doctorId]
    );

    if (doctorInfo.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    const doctorName = doctorInfo[0].name;

    // Get appointment statistics
    const [appointmentStats] = await pool.execute(`
      SELECT 
        status,
        COUNT(*) as count
      FROM appointments 
      WHERE doctor_name = ?
      GROUP BY status
    `, [doctorName]);

    // Get total appointments
    const [totalAppointments] = await pool.execute(
      'SELECT COUNT(*) as total FROM appointments WHERE doctor_name = ?',
      [doctorName]
    );

    // Get unique patients count
    const [uniquePatients] = await pool.execute(
      'SELECT COUNT(DISTINCT user_id) as total FROM appointments WHERE doctor_name = ?',
      [doctorName]
    );

    // Get today's appointments
    const [todayAppointments] = await pool.execute(
      'SELECT COUNT(*) as total FROM appointments WHERE doctor_name = ? AND DATE(appointment_date) = CURDATE()',
      [doctorName]
    );

    // Get upcoming appointments (next 7 days)
    const [upcomingAppointments] = await pool.execute(`
      SELECT COUNT(*) as total FROM appointments 
      WHERE doctor_name = ? AND appointment_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 7 DAY)
      AND status IN ('scheduled', 'confirmed')
    `, [doctorName]);

    res.json({
      appointments: {
        total: totalAppointments[0].total,
        today: todayAppointments[0].total,
        upcoming: upcomingAppointments[0].total,
        byStatus: appointmentStats
      },
      patients: {
        total: uniquePatients[0].total
      }
    });
  } catch (error) {
    console.error('Get doctor stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
