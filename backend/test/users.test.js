const request = require('supertest');
const { expect } = require('chai');
const app = require('../app');

let tokenAdmin;

describe('Pruebas de Usuarios', () => {

    // Antes de las pruebas, hacemos login como admin
    before(async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                usuario: 'admin',
                contrasena: '1234'
            });

        tokenAdmin = res.body.token;
    });

    const request = require('supertest');
const { expect } = require('chai');
const app = require('../app');

let tokenAdmin;

describe('Pruebas de Usuarios', () => {

    // Antes de las pruebas, hacemos login como admin
    before(async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                usuario: 'admin',
                contrasena: '1234'
            });

        tokenAdmin = res.body.token;
    });

    it('Debe crear un usuario correctamente', async () => {
        const unique = Date.now();
        const res = await request(app)
            .post('/api/auth')
            .set('Authorization', `Bearer ${tokenAdmin}`)
            .send({
                nombre: 'Usuario Test',
                telefono: `550235${unique}`,
                usuario: `usuario_test__${unique}`,
                contrasena: '1234',
                tipo_usuario: 2,
                notas: 'Prueba de creación'
            });

        expect(res.status).to.equal(201);
        expect(res.body).to.have.property('id');
        expect(res.body).to.have.property('usuario', `usuario_test__${unique}`);
    });

});
});
