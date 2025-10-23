const express = require('express');
const router = express.Router();
const { createUser, transferMoney } = require('../controllers/transferController');

router.post('/create-user', createUser);
router.post('/transfer', transferMoney);

module.exports = router;
