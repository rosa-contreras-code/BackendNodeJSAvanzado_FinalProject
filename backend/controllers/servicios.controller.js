const servicioService = require('../services/servicios.service');

async function create(req, res) {
    const servicio = await servicioService.createServicio(req.body);
    res.status(201).json(servicio);
}

async function getAll(req, res) {
    const servicios = await servicioService.getAllServicios();
    res.json(servicios);
}

async function getById(req, res) {
    const servicio = await servicioService.getServicioById(req.params.id);
    if (!servicio) return res.status(404).json({ message: 'Servicio no encontrado' });
    res.json(servicio);
}

async function update(req, res) {
    const servicio = await servicioService.updateServicio(req.params.id, req.body);
    if (!servicio) return res.status(404).json({ message: 'Servicio no encontrado' });
    res.json(servicio);
}

async function remove(req, res) {
    const deleted = await servicioService.deleteServicio(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Servicio no encontrado' });
    res.json({ message: 'Servicio eliminado correctamente' });
}

module.exports = { create, getAll, getById, update, remove };


