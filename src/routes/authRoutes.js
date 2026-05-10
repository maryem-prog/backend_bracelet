const express = require('express');
const router = express.Router();

const {
  login,
  getProfile,
  register,
} = require('../controllers/authController');

router.post('/login', login);
router.post('/register', register);
router.get('/profile/:id', getProfile);

module.exports = router;