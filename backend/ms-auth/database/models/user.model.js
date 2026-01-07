const { DataTypes } = require('sequelize');
const sequelize = require('../index');

const User = sequelize.define('Usuarios', {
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
        type: DataTypes.STRING(20),
        unique: true,
        allowNull: false
    },
    usuario: {
        type: DataTypes.STRING(45),
        allowNull: false,
        unique: true
    },
    contrasena: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    tipo_usuario: {
        type: DataTypes.TINYINT,
        allowNull: false,
        comment: '1 = Administrador, 2 = Profesional'
    },
    estado: {
        type: DataTypes.TINYINT,
        defaultValue: 1
    },
    notas: {
        type: DataTypes.TEXT
    },
    fecha_registro: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'usuarios',
    timestamps: false
});
module.exports = User;