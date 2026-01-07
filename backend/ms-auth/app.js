const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importación de rutas
const authRoutes = require('./routes/auth.routes');

const app = express();

// Middlewares globales
app.use(express.json()); // prevención básica de XSS
app.use(cors()); // control de acceso entre orígenes

// Rutas principales
app.use('/api/auth', authRoutes);

// Ruta raíz
app.get('/', (req, res) => {
    res.send('Servidor activo - SISTEMA DE GESTIÓN DE CITAS PARA PELUQUERÍA - ms-auth');
});

module.exports = app;
