async function login() {
  const usuario = document.getElementById('usuario').value;
  const contrasena = document.getElementById('contrasena').value;

  try {
    const res = await fetch(`${API_AUTH}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario, contrasena })
    });

    const data = await res.json();

    if (!res.ok) {
      document.getElementById('error').innerText = data.message;
      return;
    }

    localStorage.setItem('token', data.token);
    localStorage.setItem('tipo_usuario', data.tipo_usuario);
    // console.log("data: ", data);
    
    // alert("data:" + data)
    window.location.href = 'dashboard.html';

  } catch (error) {
    document.getElementById('error').innerText = 'Error de conexión';
  }
}

function logout() {
  localStorage.removeItem('token');
  window.location.href = 'index.html';
}

function manejarRespuestaAuth(res) {
  if (res.status === 401 || res.status === 403) {
    alert('Tu sesión ha expirado. Por favor inicia sesión nuevamente.');
    logout();
    return false;
  }
  return true;
}
