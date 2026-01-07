const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importación de rutas
const clientesRoutes = require('./routes/clientes.routes');
const serviciosRoutes = require('./routes/servicios.routes');

const app = express();

// Middlewares globales
app.use(express.json()); // prevención básica de XSS
app.use(cors()); // control de acceso entre orígenes

// Rutas principales
app.use('/api/servicios', serviciosRoutes);
app.use('/api/clientes', clientesRoutes);

// Ruta raíz
app.get('/', (req, res) => {
    res.send('Servidor activo - SISTEMA DE GESTIÓN DE CITAS PARA PELUQUERÍA');
});

module.exports = app;
