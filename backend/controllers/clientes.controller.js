const clienteService = require('../services/clientes.service');

async function create(req, res) {
    const { nombre, telefono } = req.body;

    if (!nombre || !telefono) {
        return res.status(400).json({
            message: 'Nombre y teléfono son obligatorios'
        });
    }

    const cliente = await clienteService.createCliente(req.body);
    res.status(201).json(cliente);
}

async function getAll(req, res) {
    const clientes = await clienteService.getAllClientes();
    res.json(clientes);
}

async function getById(req, res) {
    const cliente = await clienteService.getClienteById(req.params.id);
    if (!cliente) return res.status(404).json({ message: 'Cliente no encontrado' });
    res.json(cliente);
}

async function update(req, res) {
    const cliente = await clienteService.updateCliente(req.params.id, req.body);
    if (!cliente) return res.status(404).json({ message: 'Cliente no encontrado' });
    res.json(cliente);
}

async function remove(req, res) {
    const deleted = await clienteService.deleteCliente(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Cliente no encontrado' });
    res.json({ message: 'Cliente eliminado correctamente' });
}

module.exports = { create, getAll, getById, update, remove };
