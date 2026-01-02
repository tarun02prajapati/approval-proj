const express = require('express');
const router = express.Router();
const auditController = require('../controllers/auditController');

router.get('/:requestId', auditController.getLogs);

module.exports = router;
