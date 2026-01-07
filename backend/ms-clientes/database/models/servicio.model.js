const { DataTypes } = require('sequelize');
const sequelize = require('../index');

const Servicio = sequelize.define('Servicios', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT
    },
    categoria: {
        type: DataTypes.STRING(75)
    },
    estado: {
        type: DataTypes.TINYINT,
        defaultValue: 1
    }
}, {
    tableName: 'servicios',
    // timestamps: false
});

module.exports = Servicio;
