const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all health resources
router.get('/', async (req, res) => {
  try {
    const [resources] = await pool.execute(
      'SELECT * FROM resources ORDER BY created_at DESC'
    );

    res.json({
      success: true,
      resources
    });
  } catch (error) {
    console.error('Get resources error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single resource by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [resources] = await pool.execute(
      'SELECT * FROM resources WHERE id = ?',
      [id]
    );

    if (resources.length === 0) {
      return res.status(404).json({ error: 'Resource not found' });
    }

    res.json({
      success: true,
      resource: resources[0]
    });
  } catch (error) {
    console.error('Get resource error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new resource (protected route)
router.post('/', authenticateToken, [
  body('title').trim().isLength({ min: 3 }).withMessage('Title must be at least 3 characters'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  body('link').optional().isURL().withMessage('Link must be a valid URL')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, link } = req.body;

    const [result] = await pool.execute(
      'INSERT INTO resources (title, description, link) VALUES (?, ?, ?)',
      [title, description, link || null]
    );

    res.status(201).json({
      success: true,
      message: 'Resource created successfully',
      resource: {
        id: result.insertId,
        title,
        description,
        link
      }
    });
  } catch (error) {
    console.error('Create resource error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
