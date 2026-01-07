const Cita = require('../database/models/cita.model');
const Cliente = require('../database/models/cliente.model');
const Servicio = require('../database/models/servicio.model');
const User = require('../database/models/user.model');

const { Op } = require('sequelize');

async function createCita(data) {
    console.time('crear-cita');
    const {
        id_usuario,
        fecha,
        hora_inicio,
        hora_fin
    } = data;

    // Buscar citas que se crucen
    const citaExistente = await Cita.findOne({
        where: {
            id_usuario,
            fecha,
            [Op.or]: [
                {
                    hora_inicio: {
                        [Op.between]: [hora_inicio, hora_fin]
                    }
                },
                {
                    hora_fin: {
                        [Op.between]: [hora_inicio, hora_fin]
                    }
                }
            ]
        }
    });

    if (citaExistente) {
        throw new Error('El profesional ya tiene una cita en ese horario');
    }
    console.timeEnd('crear-cita');
    return await Cita.create({
        id_usuario,
        id_cliente: data.id_cliente,
        id_servicio: data.id_servicio,
        fecha,
        hora_inicio,
        hora_fin,
        notas: data.notas
    });
}

async function getAllCitas() {
  return await Cita.findAll({
    include: [
      {
        model: Cliente,
        attributes: ['id', 'nombre']
      },
      {
        model: Servicio,
        attributes: ['id', 'nombre']
      },
      {
        model: User,
        attributes: ['id', 'nombre']
      }
    ],
    // where: { id_usuario: req.usuario.id }
  });
}

async function getCitaById(id) {
    return await Cita.findByPk(id);
}

async function updateCita(id, data) {
    const cita = await Cita.findByPk(id);
    if (!cita) return null;

    return await cita.update(data);
}

async function deleteCita(id) {
    const cita = await Cita.findByPk(id);
    if (!cita) return null;

    await cita.destroy();
    return true;
}

module.exports = {
    createCita,
    getAllCitas,
    getCitaById,
    updateCita,
    deleteCita
};
