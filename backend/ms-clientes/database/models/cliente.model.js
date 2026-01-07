const { DataTypes } = require('sequelize');
const sequelize = require('../index');

const Cliente = sequelize.define('Clientes', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    telefono: {
        type: DataTypes.STRING(25),
        allowNull: false,
        unique: true
    },
    notas: {
        type: DataTypes.TEXT
    },
    estado: {
        type: DataTypes.TINYINT,
        defaultValue: 1
    },
    fecha_registro: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'clientes',
    timestamps: false
});

module.exports = Cliente;
