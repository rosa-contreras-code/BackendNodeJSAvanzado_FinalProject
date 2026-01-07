const User = require('../database/models/user.model');

async function createUser(data) {
    const { usuario, telefono } = data;

    // Validar usuario único
    const existeUsuario = await User.findOne({
        where: { usuario }
    });

    if (existeUsuario) {
        throw new Error('El nombre de usuario ya se encuentra registrado');
    }

    // Validar teléfono único
    const existeTelefono = await User.findOne({
        where: { telefono }
    });

    if (existeTelefono) {
        throw new Error('El teléfono ya se encuentra registrado');
    }

    return await User.create({
        nombre: data.nombre,
        telefono: data.telefono,
        usuario: data.usuario,
        contrasena: data.contrasena,
        tipo_usuario: data.tipo_usuario,
        notas: data.notas
        // estado y fecha_registro automáticos
    });
}

async function getAllUsers() {
    return await User.findAll();
}

async function getAvailableUsers() {
    return await  User.findAll({
        attributes: ['id', 'nombre'], // SOLO lo necesario
        where: {
            estado: 1
            // tipo_usuario: 2 // solo profesionales
        }
    });
}

async function getUserById(id) {
    return await User.findByPk(id);
}
async function updateUser(id, data) {
    const user = await User.findByPk(id);
    if (!user) return null;

    return await user.update(data);
}

async function deleteUser(id) {
    const user = await User.findByPk(id);
    if (!user) return null;

    await user.destroy();
    return true;
}

module.exports = {
    getAvailableUsers,
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};
