const express = require('express');
const router = express.Router();

const {
  addHealthData,
  getLatestHealthData,
  getHealthHistory,
} = require('../controllers/healthController');

router.post('/', addHealthData);
router.get('/latest/:patientId', getLatestHealthData);
router.get('/history/:patientId', getHealthHistory);

module.exports = router;