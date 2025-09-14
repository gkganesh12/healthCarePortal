const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { authenticateToken, requireAdmin, requireDoctorOrAdmin, requirePatient } = require('../middleware/auth');

const router = express.Router();

// Get all doctors
router.get('/doctors', async (req, res) => {
  try {
    const [doctors] = await pool.execute(
      'SELECT id, name, department, specialization, email, phone, available_days, available_hours FROM doctors ORDER BY department, name'
    );
    res.json(doctors);
  } catch (error) {
    console.error('Get doctors error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get doctors by department
router.get('/doctors/department/:department', async (req, res) => {
  try {
    const { department } = req.params;
    const [doctors] = await pool.execute(
      'SELECT id, name, department, specialization, email, phone, available_days, available_hours FROM doctors WHERE department = ? ORDER BY name',
      [department]
    );
    res.json(doctors);
  } catch (error) {
    console.error('Get doctors by department error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all departments
router.get('/departments', async (req, res) => {
  try {
    const [departments] = await pool.execute(
      'SELECT DISTINCT department FROM doctors ORDER BY department'
    );
    res.json(departments.map(d => d.department));
  } catch (error) {
    console.error('Get departments error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Book new appointment (patients only)
router.post('/book', requirePatient, [
  body('doctor_name').trim().notEmpty().withMessage('Doctor name is required'),
  body('department').trim().notEmpty().withMessage('Department is required'),
  body('appointment_date').isDate().withMessage('Valid appointment date is required'),
  body('appointment_time').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid appointment time is required (HH:MM format)'),
  body('reason').trim().isLength({ min: 10 }).withMessage('Reason must be at least 10 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { doctor_name, department, appointment_date, appointment_time, reason, notes } = req.body;
    const userId = req.user.id;

    // Check if appointment slot is already taken
    const [existingAppointments] = await pool.execute(
      'SELECT id FROM appointments WHERE doctor_name = ? AND appointment_date = ? AND appointment_time = ? AND status != "cancelled"',
      [doctor_name, appointment_date, appointment_time]
    );

    if (existingAppointments.length > 0) {
      return res.status(400).json({ error: 'This appointment slot is already booked' });
    }

    // Check if appointment date is in the future
    const appointmentDateTime = new Date(`${appointment_date} ${appointment_time}`);
    if (appointmentDateTime <= new Date()) {
      return res.status(400).json({ error: 'Appointment must be scheduled for a future date and time' });
    }

    // Insert new appointment
    const [result] = await pool.execute(
      'INSERT INTO appointments (user_id, doctor_name, department, appointment_date, appointment_time, reason, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, doctor_name, department, appointment_date, appointment_time, reason, notes || null]
    );

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment: {
        id: result.insertId,
        doctor_name,
        department,
        appointment_date,
        appointment_time,
        reason,
        notes,
        status: 'scheduled'
      }
    });
  } catch (error) {
    console.error('Book appointment error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user's appointments
router.get('/my-appointments', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const [appointments] = await pool.execute(
      'SELECT id, doctor_name, department, appointment_date, appointment_time, reason, status, notes, created_at FROM appointments WHERE user_id = ? ORDER BY appointment_date DESC, appointment_time DESC',
      [userId]
    );
    res.json(appointments);
  } catch (error) {
    console.error('Get user appointments error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all appointments (admin and doctors only)
router.get('/all', requireDoctorOrAdmin, async (req, res) => {
  try {
    const [appointments] = await pool.execute(`
      SELECT a.id, a.doctor_name, a.department, a.appointment_date, a.appointment_time, 
             a.reason, a.status, a.notes, a.created_at, u.name as patient_name, u.email as patient_email
      FROM appointments a 
      JOIN users u ON a.user_id = u.id 
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `);
    res.json(appointments);
  } catch (error) {
    console.error('Get all appointments error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update appointment status (doctors and admins only)
router.patch('/:id/status', requireDoctorOrAdmin, [
  body('status').isIn(['scheduled', 'confirmed', 'completed', 'cancelled']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { status } = req.body;

    // Check if appointment exists (doctors and admins can update any appointment)
    const [appointments] = await pool.execute(
      'SELECT id FROM appointments WHERE id = ?',
      [id]
    );

    if (appointments.length === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    // Update appointment status
    await pool.execute(
      'UPDATE appointments SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, id]
    );

    res.json({ message: 'Appointment status updated successfully' });
  } catch (error) {
    console.error('Update appointment status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Cancel appointment (patients can only cancel their own, doctors/admins can cancel any)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Role-based access control for cancellation
    let whereClause = 'SELECT id, user_id FROM appointments WHERE id = ?';
    let queryParams = [id];
    
    // If user is patient, they can only cancel their own appointments
    if (req.user.role === 'patient') {
      whereClause = 'SELECT id, user_id FROM appointments WHERE id = ? AND user_id = ?';
      queryParams = [id, userId];
    }
    
    const [appointments] = await pool.execute(whereClause, queryParams);

    if (appointments.length === 0) {
      return res.status(404).json({ error: 'Appointment not found or access denied' });
    }

    // Update appointment status to cancelled instead of deleting
    await pool.execute(
      'UPDATE appointments SET status = "cancelled", updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );

    res.json({ message: 'Appointment cancelled successfully' });
  } catch (error) {
    console.error('Cancel appointment error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
