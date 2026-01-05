const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importación de rutas
const citasRoutes = require('./routes/citas.routes');
const authRoutes = require('./routes/auth.routes');
const clientesRoutes = require('./routes/clientes.routes');
const serviciosRoutes = require('./routes/servicios.routes');

// Importación de ejemplos de Event Loop
const {
    validateAppointments, 
    systemNotifications, 
    registerAppointment
} = require('./examples/eventLoopExamples');

const app = express();

// Middlewares globales
app.use(express.json()); // prevención básica de XSS
app.use(cors()); // control de acceso entre orígenes

// Rutas principales
app.use('/api/citas', citasRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/servicios', serviciosRoutes);
app.use('/api/clientes', clientesRoutes);

// Ruta raíz
app.get('/', (req, res) => {
    res.send('Servidor activo - SISTEMA DE GESTIÓN DE CITAS PARA PELUQUERÍA');
});

// RUTAS DE PRUEBA - EVENT LOOP
//Ejemplo 1: tarea pesada no bloqueante
app.get('/test-validate-appointments', (req, res) => {
    validateAppointments();
    res.send('Validación de citas iniciada. Revise la consola del servidor.');
});

// Ejemplo 2: orden de ejecución del Event Loop
app.get('/test-system-notifications', (req, res) => {
    systemNotifications();
    res.send('Procesamiento de notificaciones ejecutado. Revise la consola.');
});

// Ejemplo 3: async / await
app.get('/test-register-appointment', (req, res) => {
    registerAppointment();
    res.send('Registro asincrónico de citas ejecutado. Revise la consola.');
});

module.exports = app;
