const request = require('supertest');
const { expect } = require('chai');
const app = require('../app');

let tokenProfesional;

describe('Pruebas de Citas', () => {

    before(async () => {
        // Login como profesional
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                usuario: 'profesional',
                contrasena: '1234'
            });

        tokenProfesional = res.body.token;
    });

    it('Debe crear una cita correctamente', async () => {
        const res = await request(app)
            .post('/api/citas')
            .set('Authorization', `Bearer ${tokenProfesional}`)
            .send({
                id_usuario: 2,
                id_cliente: 1,
                id_servicio: 1,
                fecha: '2026-02-20',
                hora_inicio: '10:00',
                hora_fin: '11:00',
                notas: 'Cita de prueba'
            });

        expect(res.status).to.equal(201);
        expect(res.body).to.have.property('id');
        expect(res.body).to.have.property('fecha', '2026-02-20');
    });

});
