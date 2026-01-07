const express = require('express');
const ctrl = require('../controllers/servicios.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/', authenticateToken, ctrl.create);
router.get('/', authenticateToken, ctrl.getAll);
router.get('/:id', authenticateToken, ctrl.getById);
router.put('/:id', authenticateToken, ctrl.update);
router.delete('/:id', authenticateToken, ctrl.remove);

module.exports = router;
