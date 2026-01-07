const citaService = require('../services/citas.service');

async function create(req, res) {
    const user = req.usuario; // viene del JWT

    // Si es profesional, solo puede crear citas para sí mismo
    if (user.tipo_usuario === 2 && req.body.id_usuario != user.id) {
        return res.status(403).json({
            message: 'No puede agendar citas para otro profesional: '
        });
    }

    try {
        const cita = await citaService.createCita(req.body);
        res.status(201).json(cita);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

async function getAll(req, res) {
  try {
    const citas = await citaService.getAllCitas();
    res.json(citas);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener citas: ' + error.message });
  }
}

async function getById(req, res) {
    const cita = await citaService.getCitaById(req.params.id);
    if (!cita) {
        return res.status(404).json({ message: 'Cita no encontrada' });
    }
    res.json(cita);
}

async function update(req, res) {
    const cita = await citaService.updateCita(req.params.id, req.body);
    if (!cita) {
        return res.status(404).json({ message: 'Cita no encontrada' });
    }
    res.json(cita);
}

async function remove(req, res) {
    const deleted = await citaService.deleteCita(req.params.id);
    if (!deleted) {
        return res.status(404).json({ message: 'Cita no encontrada' });
    }
    res.json({ message: 'Cita eliminada correctamente' });
}

module.exports = {
    create,
    getAll,
    getById,
    update,
    remove
};