const express = require('express');
const router = express.Router();
const db = require('../db');

const VALID_FIELDS = new Set(['current', 'voltage', 'temperature', 'time']);

router.post('/data', async (req, res) => {
  try {
    const { battery_id, current, voltage, temperature, time } = req.body;
    if (!battery_id || current == null || voltage == null || temperature == null || !time) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const query = `
      INSERT INTO battery_data (battery_id, current, voltage, temperature, time)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id
    `;
    const values = [battery_id, current, voltage, temperature, time];
    const result = await db.query(query, values);
    res.status(201).json({ id: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const battery_id = req.params.id;
    const limit = Math.min(parseInt(req.query.limit || '1000', 10), 5000);
    const offset = parseInt(req.query.offset || '0', 10);

    const q = `
      SELECT id, battery_id, current, voltage, temperature, time
      FROM battery_data
      WHERE battery_id = $1
      ORDER BY time DESC
      LIMIT $2 OFFSET $3
    `;
    const result = await db.query(q, [battery_id, limit, offset]);
    res.json({ data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id/:field', async (req, res) => {
  try {
    const { id: battery_id, field } = req.params;
    if (!VALID_FIELDS.has(field)) {
      return res.status(400).json({ error: 'Invalid field requested' });
    }

    const start = req.query.start;
    const end = req.query.end;

    let q = `SELECT time, ${field} FROM battery_data WHERE battery_id = $1`;
    const params = [battery_id];

    if (start) {
      params.push(start);
      q += ` AND time >= $${params.length}`;
    }
    if (end) {
      params.push(end);
      q += ` AND time <= $${params.length}`;
    }

    q += ` ORDER BY time ASC`;

    const result = await db.query(q, params);
    res.json({ data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;