require('dotenv').config();
const sequelize = require('./database');
// require('./database/models'); // carga asociaciones
const app = require('./app');

const PORT = process.env.PORT || 3000;

// Sincronizar base de datos
sequelize.sync()
    .then(() => {
        console.log('Base de datos sincronizada correctamente');
    })
    .catch(err => {
        console.error('Error al sincronizar la base de datos:', err);
    });

// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log('Entorno actual:', process.env.NODE_ENV);
});
