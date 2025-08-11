const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');

router.post('/register', async (req, res) => {
  const { usuario, nombre, password } = req.body;

  if (!usuario || !nombre || !password) {
    return res.status(400).json({ error: 'Faltan datos' });
  }

  try {
    const [existingUser] = await new Promise((resolve, reject) => {
      db.query('SELECT * FROM usuarios WHERE usuario = ?', [usuario], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (existingUser) {
      return res.status(409).json({ error: 'El usuario ya existe' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      'INSERT INTO usuarios (usuario, nombre, password) VALUES (?, ?, ?)',
      [usuario, nombre, hashedPassword],
      (err, results) => {
        if (err) return res.status(500).json({ error: 'Error al guardar usuario' });
        return res.json({ success: true, message: 'Usuario registrado con éxito' });
      }
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

module.exports = router;
