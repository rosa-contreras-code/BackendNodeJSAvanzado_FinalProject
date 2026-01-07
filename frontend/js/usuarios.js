let modalUsuario;

async function cargarUsuarios() {
  document.getElementById('titulo').innerText = 'Usuarios';

  const res = await fetch(API_USUARIOS, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });
  if (!manejarRespuestaAuth(res)) return;

  const usuarios = await res.json();

  let html = `
    <button class="btn btn-success mb-3" onclick="abrirModalUsuario()">Nuevo Usuario</button>

    <table class="table table-bordered table-striped">
      <thead class="table-dark">
        <tr>
          <th>Nombre</th>
          <th>Usuario</th>
          <th>Teléfono</th>
          <th>Tipo</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
  `;

  usuarios.forEach(u => {
    html += `
      <tr>
        <td>${u.nombre}</td>
        <td>${u.usuario}</td>
        <td>${u.telefono}</td>
        <td>${u.tipo_usuario === 1 ? 'Administrador' : 'Profesional'}</td>
        <td>
          <button class="btn btn-sm btn-secondary" onclick="editarUsuario(${u.id})">Editar</button>
        </td>
      </tr>
    `;
  });

  html += '</tbody></table>';

  document.getElementById('contenido').innerHTML = html;
}

function abrirModalUsuario() {
  usuarioId.value = '';
  nombreUsuario.value = '';
  telefonoUsuario.value = '';
  usuarioLogin.value = '';
  contrasenaUsuario.value = '';
  tipoUsuario.value = 2;

  modalUsuario = new bootstrap.Modal(document.getElementById('modalUsuario'));
  modalUsuario.show();
}

async function editarUsuario(id) {
  const res = await fetch(`${API_USUARIOS}/${id}`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });

  if (!manejarRespuestaAuth(res)) return;

  const u = await res.json();

  usuarioId.value = u.id;
  nombreUsuario.value = u.nombre;
  telefonoUsuario.value = u.telefono;
  usuarioLogin.value = u.usuario;
  tipoUsuario.value = u.tipo_usuario;

  contrasenaUsuario.value = ''; // no se edita por defecto

  modalUsuario = new bootstrap.Modal(document.getElementById('modalUsuario'));
  modalUsuario.show();
}

async function guardarUsuario() {
  const id = usuarioId.value;

  const data = {
    nombre: nombreUsuario.value,
    telefono: telefonoUsuario.value,
    usuario: usuarioLogin.value,
    tipo_usuario: tipoUsuario.value,
    contrasena: contrasenaUsuario.value
  };

  if (!id) {
    data.contrasena = contrasenaUsuario.value;
  }

  if (!data.nombre || !data.telefono || !data.usuario) {
    alert('Complete todos los campos obligatorios');
    return;
  }

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_USUARIOS}/${id}` : API_USUARIOS;

  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(data)
  });
  if (!manejarRespuestaAuth(res)) return;

  const result = await res.json();

  if (!res.ok) {
    alert(result.message || 'Error al guardar usuario');
    return;
  }

  modalUsuario.hide();
  cargarUsuarios();
}
