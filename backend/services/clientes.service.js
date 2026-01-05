const Cliente = require('../database/models/cliente.model');

async function createCliente(data) {
    const { telefono } = data;

    const existe = await Cliente.findOne({
        where: { telefono }
    });
    //Previene números duplicados
    if (existe) {
        throw new Error('El teléfono ya se encuentra registrado');
    }

    return await Cliente.create({
        nombre: data.nombre,
        telefono: data.telefono,
        notas: data.notas
    });
}


async function getAllClientes() {
    return await Cliente.findAll();
}

async function getClienteById(id) {
    return await Cliente.findByPk(id);
}

async function updateCliente(id, data) {
    const cliente = await Cliente.findByPk(id);
    if (!cliente) return null;
    return await cliente.update(data);
}

async function deleteCliente(id) {
    const cliente = await Cliente.findByPk(id);
    if (!cliente) return null;
    await cliente.destroy();
    return true;
}

module.exports = {
    createCliente,
    getAllClientes,
    getClienteById,
    updateCliente,
    deleteCliente
};
