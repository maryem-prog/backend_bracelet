const db = require('../config/db');

exports.addHealthData = (req, res) => {
  const { patient_id, heart_rate, spo2, temperature, movement_status } = req.body;

  const sql = `
    INSERT INTO health_data (patient_id, heart_rate, spo2, temperature, movement_status)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [patient_id, heart_rate, spo2, temperature, movement_status],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        message: 'Données de santé ajoutées avec succès',
        id: result.insertId,
      });
    }
  );
};

exports.getLatestHealthData = (req, res) => {
  const { patientId } = req.params;

  const sql = `
    SELECT * FROM health_data
    WHERE patient_id = ?
    ORDER BY created_at DESC
    LIMIT 1
  `;

  db.query(sql, [patientId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results[0] || null);
  });
};

exports.getHealthHistory = (req, res) => {
  const { patientId } = req.params;

  const sql = `
    SELECT * FROM health_data
    WHERE patient_id = ?
    ORDER BY created_at DESC
  `;

  db.query(sql, [patientId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
};