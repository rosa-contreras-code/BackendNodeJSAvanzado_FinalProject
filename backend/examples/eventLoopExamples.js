//Event Loop y Asincronía – Ejemplos Integrados

// ===============================
// EJEMPLO 1: VALIDACIÓN MASIVA DE CITAS (NO BLOQUEANTE)
// ===============================

function validateAppointments() {
    let processed = 0;
    let index = 0;
    const totalAppointments = 500000;

    function processBatch() {
        const limit = Math.min(index + 50000, totalAppointments);

        for (; index < limit; index++) {
            processed++;
        }

        console.log(
            `Citas procesadas: ${processed} de ${totalAppointments}`
        );

        if (index < totalAppointments) {
            // setImmediate permite ceder el control al Event Loop
            setImmediate(processBatch);
        } else {
            console.log('Validación de citas completada');
        }
    }

    processBatch();
}

// ===============================
// EJEMPLO 2: PRIORIDAD DE EVENTOS DEL SISTEMA
// ===============================

function systemNotifications() {
    console.log('Inicio del procesamiento de notificaciones');

    // Prioridad alta
    process.nextTick(() => {
        console.log('Notificación crítica del sistema');
    });

    // Temporizador
    setTimeout(() => {
        console.log('Notificación programada');
    }, 0);

    // Prioridad baja
    setImmediate(() => {
        console.log('Notificación de baja prioridad');
    });

    console.log('Fin del procesamiento inicial');
}

// ===============================
// EJEMPLO 3: REGISTRO ASINCRÓNICO DE CITA.
// ===============================

function saveAppointment() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Cita registrada correctamente');
        }, 1500);
    });
}

async function registerAppointment() {
    console.log('Registrando cita...');
    const result = await saveAppointment();
    console.log(result);
}

module.exports = {
    validateAppointments,
    systemNotifications,
    registerAppointment
};
