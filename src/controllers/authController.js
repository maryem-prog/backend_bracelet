const db = require('../config/db');

exports.login = (req, res) => {
  const { username, password } = req.body;

  const sql = `
    SELECT id, username, full_name, role
    FROM users
    WHERE username = ? AND password = ?
    LIMIT 1
  `;

  db.query(sql, [username, password], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Identifiant ou mot de passe incorrect',
      });
    }

    return res.json({
      success: true,
      message: 'Connexion réussie',
      user: results[0],
    });
  });
};

exports.register = (req, res) => {
  const { username, password, full_name } = req.body;

  if (!username || !password || !full_name) {
    return res.status(400).json({
      success: false,
      message: 'Tous les champs sont obligatoires',
    });
  }

  const checkSql = `
    SELECT id
    FROM users
    WHERE username = ?
    LIMIT 1
  `;

  db.query(checkSql, [username], (checkErr, checkResults) => {
    if (checkErr) {
      return res.status(500).json({ error: checkErr.message });
    }

    if (checkResults.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cet identifiant existe déjà',
      });
    }

    const insertSql = `
      INSERT INTO users (username, password, full_name, role)
      VALUES (?, ?, ?, ?)
    `;

    db.query(
      insertSql,
      [username, password, full_name, 'Proche aidant responsable'],
      (insertErr, result) => {
        if (insertErr) {
          return res.status(500).json({ error: insertErr.message });
        }

        return res.status(201).json({
          success: true,
          message: 'Compte créé avec succès',
          user: {
            id: result.insertId,
            username,
            full_name,
            role: 'Proche aidant responsable',
          },
        });
      }
    );
  });
};

exports.getProfile = (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT id, username, full_name, role
    FROM users
    WHERE id = ?
    LIMIT 1
  `;

  db.query(sql, [id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    return res.json({
      success: true,
      user: results[0],
    });
  });
};