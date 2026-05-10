const express = require('express');
const router = express.Router();
const { getLatestLocation } = require('../controllers/locationController');

router.get('/latest/:patientId', getLatestLocation);

module.exports = router;