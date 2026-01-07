const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importación de rutas
const citasRoutes = require('./routes/citas.routes');
const app = express();

// Middlewares globales
app.use(express.json()); // prevención básica de XSS
app.use(cors()); // control de acceso entre orígenes

// Rutas principales
app.use('/api/citas', citasRoutes);

// Ruta raíz
app.get('/', (req, res) => {
    res.send('Servidor activo - SISTEMA DE GESTIÓN DE CITAS PARA PELUQUERÍA');
});

module.exports = app;
