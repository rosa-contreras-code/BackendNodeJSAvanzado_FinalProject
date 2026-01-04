// const {usuarios} = require('../utils/mockData');
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET;

async function login(req, res) {
    const {usuario, contrasena} = req.body;

    if (!usuario || !contrasena ) {
        return res.status(400).json({message: 'Datos incompletos'});
    }

    // Usuario simulado
    const user = {
        usuario,
        contrasena,
        tipo_usuario: 'administrador' 
    };

    const token = jwt.sign(user, SECRET_KEY, {
        expiresIn: '30m'
    });

    res.json({message: 'Autenticación exitosa', token});
}

async function create(req, res) {
    const {
        nombre,
        telefono,
        usuario,
        contrasena,
        tipo_usuario,
        notas
    } = req.body;
   
    if (!nombre || !telefono || !usuario || !contrasena || !tipo_usuario) {
        return res.status(400).json({message: 'Datos incompletos'});
    }

    //Datos simulados
    const id = Math.random();

    res.json({message: 'Registro exitoso', id});
}

module.exports = {create, login };