const express = require('express');
const ctrl = require('../controllers/auth.controller');

const { authenticateToken } = require('../middlewares/auth.middleware');
const { isAdmin } = require('../middlewares/role.middleware');

const router = express.Router();

router.post('/login', ctrl.login);
router.get('/validate', authenticateToken, (req, res) => {
    res.json({
        valid: true,
        usuario: req.usuario
    });
});
router.get('/', authenticateToken, isAdmin, ctrl.getAll);
router.get('/available', authenticateToken, ctrl.getAvailableUsers);
router.post('/', authenticateToken, isAdmin, ctrl.create);
router.get('/:id', authenticateToken, isAdmin, ctrl.getById);
router.put('/:id', authenticateToken, isAdmin, ctrl.update);
router.delete('/:id', authenticateToken, isAdmin, ctrl.remove);

module.exports = router;