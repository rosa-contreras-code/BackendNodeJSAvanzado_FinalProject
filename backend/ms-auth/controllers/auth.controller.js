const userService = require('../services/users.service');
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET;

//iniciar sesión
async function login(req, res) {
    const { usuario, contrasena } = req.body;

    // VALIDACIÓN OBLIGATORIA
    if (!usuario || !contrasena) {
        return res.status(400).json({
            message: 'Usuario y contraseña son obligatorios'
        });
    }
    try {
        const users = await userService.getAllUsers();
        const user = users.find(
            u => u.usuario === usuario && u.contrasena === contrasena
        );

        if (!user) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }

        const token = jwt.sign(
            {
                id: user.id,
                tipo_usuario: user.tipo_usuario
            },
            SECRET_KEY,
            { expiresIn: '30m' }
        );

        res.json({ token, tipo_usuario: user.tipo_usuario});
    } catch (error) {
        res.status(500).json({ message: 'Error en login', error: error.message });
    }
}

async function getAll(req, res) {
    try {
        const users = await userService.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener usuarios ' + error.message });
    }
}
async function getAvailableUsers(req, res) {
    try {
        const users = await userService.getAvailableUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener usuarios ' + error.message });
    }
}
//crear
async function create(req, res) {
    const { nombre, telefono, usuario, contrasena, tipo_usuario } = req.body;

    if (!nombre || !telefono || !usuario || !contrasena || !tipo_usuario) {
        return res.status(400).json({
            message: 'Todos los campos obligatorios deben ser enviados'
        });
    }

    try {
        const user = await userService.createUser(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: 'Error al crear usuario', error: error.message });
    }
}

// buscar
async function getById(req, res) {
    try {
        const user = await userService.getUserById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener usuario' });
    }
}

// actualizar
async function update(req, res) {
    try {
        const user = await userService.updateUser(req.params.id, req.body);
        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar usuario' });
    }
}

// eliminar
async function remove(req, res) {
    try {
        const deleted = await userService.deleteUser(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        res.json({ message: 'Usuario eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar usuario' });
    }
}

module.exports = {
    getAll,
    getAvailableUsers,
    create,
    getById,
    update,
    remove,
    login
};