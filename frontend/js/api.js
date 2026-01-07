const API_AUTH = 'http://localhost:3001/api/auth';
const API_CITAS = 'http://localhost:3003/api/citas';
const API_CLIENTES = 'http://localhost:3002/api/clientes';
const API_SERVICIOS = 'http://localhost:3002/api/servicios';
const API_USUARIOS = 'http://localhost:3001/api/auth';

function getToken() {
  return localStorage.getItem('token');
}

