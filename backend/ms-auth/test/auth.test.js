const request = require('supertest');
const { expect } = require('chai');
const app = require('../app');

describe('Pruebas de Autenticación', () => {

    it('Debe fallar el login si faltan datos', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({});

        expect(res.status).to.equal(400);
        expect(res.body).to.have.property('message');
    });

    it('Debe permitir login con credenciales válidas', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                usuario: 'admin',
                contrasena: '1234'
            });

        expect(res.status).to.equal(200);
        expect(res.body).to.have.property('token');
    });

});
