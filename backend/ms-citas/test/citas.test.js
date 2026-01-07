const request = require('supertest');
const { expect } = require('chai');
const app = require('../app');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;
let tokenProfesional;
let profesionalId;

describe('Pruebas de Citas', () => {

    before(() => {
        const payload = {
            id: 2,            // profesional
            tipo_usuario: 2
        };

        tokenProfesional = jwt.sign(payload, JWT_SECRET, {
            expiresIn: '30m'
        });

        profesionalId = payload.id;
    });


    it('Debe crear una cita correctamente', async () => {
        const fecha = new Date();
        fecha.setDate(fecha.getDate() + 7);
        const fechaStr = fecha.toISOString().split('T')[0];

        const res = await request(app)
            .post('/api/citas')
            .set('Authorization', `Bearer ${tokenProfesional}`)
            .send({
                id_usuario: profesionalId,
                id_cliente: 1,
                id_servicio: 1,
                fecha: fechaStr,
                hora_inicio: '20:20',
                hora_fin: '21:00',
                notas: 'Cita de prueba'
            });

        expect(res.status).to.equal(201);
        expect(res.body).to.have.property('id');
        expect(res.body).to.have.property('fecha', fechaStr);
    });
});
