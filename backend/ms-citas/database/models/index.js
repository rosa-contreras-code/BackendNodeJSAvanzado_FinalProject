// const User = require('./user.model');
// const Cliente = require('./cliente.model');
// const Servicio = require('./servicio.model');
// const Cita = require('./cita.model');

// // Relaciones
// User.hasMany(Cita, { foreignKey: 'id' });
// Cita.belongsTo(User, { foreignKey: 'id_usuario' });

// Cliente.hasMany(Cita, { foreignKey: 'id' });
// Cita.belongsTo(Cliente, { foreignKey: 'id_cliente' });

// Servicio.hasMany(Cita, { foreignKey: 'id' });
// Cita.belongsTo(Servicio, { foreignKey: 'id_servicio' });

// module.exports = {
//     User,
//     Cliente,
//     Servicio,
//     Cita
// };
// // const Cita = require('./cita.model');

// // module.exports = {
// //     Cita
// // };
const Cita = require('./cita.model');
const Cliente = require('./cliente.model');
const Servicio = require('./servicio.model');
const User = require('./user.model');

// Usuario (Profesional) -> Citas
User.hasMany(Cita, { foreignKey: 'id_usuario' });
Cita.belongsTo(User, { foreignKey: 'id_usuario' });

// Cliente -> Citas
Cliente.hasMany(Cita, { foreignKey: 'id_cliente' });
Cita.belongsTo(Cliente, { foreignKey: 'id_cliente' });

// Servicio -> Citas
Servicio.hasMany(Cita, { foreignKey: 'id_servicio' });
Cita.belongsTo(Servicio, { foreignKey: 'id_servicio' });

module.exports = {
  Cita,
  Cliente,
  Servicio,
  User
};
