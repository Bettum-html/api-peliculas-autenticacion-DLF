const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { SECRET } = require('../middleware/autenticacion');

// Usuario de prueba (puedes luego usar BD)
const USER = {
  username: 'admin',
  password: '1234'
};

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username !== USER.username || password !== USER.password) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  const token = jwt.sign(
    { username },
    SECRET,
    { expiresIn: '1h' }
  );

  res.json({ token });
});

module.exports = router;