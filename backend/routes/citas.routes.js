const express = require('express');
const ctrl = require('../controllers/citas.controller');

const { authenticateToken } = require('../middlewares/auth.middleware');
const { isAdmin } = require('../middlewares/role.middleware');

const router = express.Router();

router.get(
    '/',
    authenticateToken,
    ctrl.getCitas
);

router.post(
    '/',
    authenticateToken,
    ctrl.createCita
);

module.exports = router;
