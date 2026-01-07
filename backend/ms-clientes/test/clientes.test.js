const request = require('supertest');
const { expect } = require('chai');
const app = require('../app');

describe('Pruebas de Clientes', () => {

    it('Debe rechazar acceso sin token', async () => {
        const res = await request(app)
            .get('/api/clientes');

        expect(res.status).to.equal(401);
    });

});
