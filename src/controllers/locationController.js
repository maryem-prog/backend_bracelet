const db = require('../config/db');

exports.getLatestLocation = (req, res) => {
  const { patientId } = req.params;

  const sql = `
    SELECT *
    FROM locations
    WHERE patient_id = ?
    ORDER BY created_at DESC
    LIMIT 1
  `;

  db.query(sql, [patientId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length === 0) {
      return res.json(null);
    }

    return res.json(results[0]);
  });
};