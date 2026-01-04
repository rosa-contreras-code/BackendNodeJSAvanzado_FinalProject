const express = require('express');
const cors = require('cors');
require('dotenv').config();

const citasRoutes = require('./routes/citas.routes');
const authRoutes = require('./routes/auth.routes');
// Importación de ejemplos de Event Loop
const {
    validateAppointments, 
    systemNotifications, 
    registerAppointment
} = require('./examples/eventLoopExamples');

const app = express();
const PORT = process.env.PORT;
// Middlewares globales
app.use(express.json()); //prevención básica de XSS al manejar JSON correctamente
app.use(cors()); //control de acceso entre orígenes

//Rutas principales
app.use('/api/citas', citasRoutes);
app.use('/api/auth', authRoutes);

// Ruta raíz
app.get('/', async (req, res) => {
    res.send('Servidor activo - SISTEMA DE GESTIÓN DE CITAS PARA PELUQUERÍA');
});

// RUTAS DE PRUEBA - EVENT LOOP
//Ejemplo 1: tarea pesada no bloqueante
app.get('/test-validate-appointments', async (req, res) => {
    validateAppointments();
    res.send('Validación de citas iniciada. Revise la consola del servidor;')
});

// Ejemplo 2: orden de ejecución del Event Loop
app.get('/test-system-notifications', async (req, res) => {
    systemNotifications();
    res.send('Procesamientgo de notificaciones ejecutado. Revise la consola.')
});

// Ejemplo 3: async / await
app.get('/test-register-appointment', async (req, res) => {
    registerAppointment();
    res.send('Registro asincrónico de citas ejecutado. Revise la consola.')
});

// Inicialización del servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});