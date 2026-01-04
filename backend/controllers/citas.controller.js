const { citas } = require('../utils/mockData');

function getCitas(req, res) {
    res.json(citas);
}

function createCita(req, res) {
    const nuevaCita = req.body;

    if (!nuevaCita.profesional || !nuevaCita.fecha || !nuevaCita.hora || !nuevaCita.cliente || !nuevaCita.servicio) {
        return res.status(400).json({ message: 'Complete todos los campos por favor' });
    }

    citas.push({
        id: citas.length + 1,
        ...nuevaCita
    });

    res.status(201).json({ message: 'Cita creada', nuevaCita });
}

module.exports = {
    getCitas,
    createCita
};
