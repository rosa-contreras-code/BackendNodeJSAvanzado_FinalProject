const request = require('supertest');
const { expect } = require('chai');
const app = require('../app');

let tokenProfesional;
let profesionalId;

describe('Pruebas de Citas', () => {

    before(async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                usuario: 'profesional',
                contrasena: '1234'
            });

        tokenProfesional = res.body.token;

        const payload = JSON.parse(
            Buffer.from(tokenProfesional.split('.')[1], 'base64').toString()
        );
        profesionalId = payload.id;
    });

    it('Debe crear una cita correctamente', async () => {
        const fecha = new Date();
        fecha.setDate(fecha.getDate() + 8);
        const fechaStr = fecha.toISOString().split('T')[0];

        const res = await request(app)
            .post('/api/citas')
            .set('Authorization', `Bearer ${tokenProfesional}`)
            .send({
                id_usuario: profesionalId,
                id_cliente: 1,
                id_servicio: 1,
                fecha: fechaStr,
                hora_inicio: '19:00',
                hora_fin: '20:00',
                notas: 'Cita de prueba'
            });

        expect(res.status).to.equal(201);
        expect(res.body).to.have.property('id');
        expect(res.body).to.have.property('fecha', fechaStr);
    });
});
