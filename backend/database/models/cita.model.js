const { DataTypes } = require('sequelize');
const sequelize = require('../index');

const Cita = sequelize.define('Citas', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    id_usuario: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false
    },
    id_cliente: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false
    },
    id_servicio: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    hora_inicio: {
        type: DataTypes.TIME,
        allowNull: false
    },
    hora_fin: {
        type: DataTypes.TIME,
        allowNull: false
    },
    estado: {
        type: DataTypes.SMALLINT,
        defaultValue: 1
    },
    notas: {
        type: DataTypes.TEXT
    }
}, {
    tableName: 'citas',
    // timestamps: false
});

module.exports = Cita;
