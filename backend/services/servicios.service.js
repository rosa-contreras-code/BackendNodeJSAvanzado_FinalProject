const Servicio = require('../database/models/servicio.model');

async function createServicio(data) {
    const { nombre, descripcion, categoria } = data;

    return await Servicio.create({
        nombre,
        descripcion,
        categoria
        // estado automático
    });
}

async function getAllServicios() {
    return await Servicio.findAll();
}

async function getServicioById(id) {
    return await Servicio.findByPk(id);
}

async function updateServicio(id, data) {
    const servicio = await Servicio.findByPk(id);
    if (!servicio) return null;
    return await servicio.update(data);
}

async function deleteServicio(id) {
    const servicio = await Servicio.findByPk(id);
    if (!servicio) return null;
    await servicio.destroy();
    return true;
}

module.exports = {
    createServicio,
    getAllServicios,
    getServicioById,
    updateServicio,
    deleteServicio
};
