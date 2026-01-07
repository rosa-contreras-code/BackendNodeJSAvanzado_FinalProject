let modalCita;

// LISTAR CITAS
async function cargarCitas() {
  document.getElementById('titulo').innerText = 'Citas';

  const res = await fetch(API_CITAS, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });
  if (!manejarRespuestaAuth(res)) return;
  const citas = await res.json();

  let html = `
    <button class="btn btn-success mb-3" onclick="abrirModalCita()">Nueva Cita</button>

    <table class="table table-bordered table-striped">
      <thead class="table-dark">
        <tr>
          <th>Fecha</th>
          <th>Hora</th>
          <th>Cliente</th>
          <th>Servicio</th>
          <th>Profesional</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
  `;

  citas.forEach(c => {
    html += `
      <tr>
        <td>${c.fecha}</td>
        <td>${c.hora_inicio} - ${c.hora_fin}</td>
        <td>${c.Cliente?.nombre || ''}</td>
        <td>${c.Servicio?.nombre || ''}</td>
        <td>${c.Usuario?.nombre || ''}</td>
        <td>${c.notas || ''}</td>
        <td>
          <button class="btn btn-sm btn-secondary" onclick="editarCita(${c.id})">Editar</button>
          <button class="btn btn-sm btn-danger" onclick="eliminarCita(${c.id})">Eliminar</button>
        </td>
      </tr>
    `;
  });

  html += '</tbody></table>';

  document.getElementById('contenido').innerHTML = html;
}

// ABRIR MODAL (NUEVA)
async function abrirModalCita() {
  document.getElementById('citaId').value = '';
  fecha.value = '';
  horaInicio.value = '';
  horaFin.value = '';
  notas.value = '';

  await cargarClientesSelect();
  await cargarServiciosSelect();
  await cargarUsuariosSelect();

  modalCita = new bootstrap.Modal(document.getElementById('modalCita'));
  modalCita.show();
}


// EDITAR
async function editarCita(id) {
  const res = await fetch(`${API_CITAS}/${id}`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  if (!manejarRespuestaAuth(res)) return;
  const c = await res.json();

  await cargarClientesSelect();
  await cargarServiciosSelect();
  await cargarUsuariosSelect();

  selectCliente.value = c.id_cliente;
  selectServicio.value = c.id_servicio;
  selectUsuario.value = c.id_usuario;
  document.getElementById('citaId').value = c.id;
  document.getElementById('fecha').value = c.fecha;
  document.getElementById('horaInicio').value = c.hora_inicio;
  document.getElementById('horaFin').value = c.hora_fin;
  document.getElementById('notas').value = c.notas || '';

  modalCita = new bootstrap.Modal(document.getElementById('modalCita'));
  modalCita.show();
}

// GUARDAR (POST / PUT)
async function guardarCita() {
  const id = citaId.value;

  const data = {
    id_cliente: selectCliente.value,
    id_servicio: selectServicio.value,
    id_usuario: selectUsuario.value,
    fecha: fecha.value,
    hora_inicio: horaInicio.value,
    hora_fin: horaFin.value,
    notas: notas.value
  };

  // Validación básica frontend
  if (!data.id_cliente || !data.id_servicio || !data.id_usuario) {
    mostrarError('Debe seleccionar cliente, servicio y profesional');
    return;
  }

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_CITAS}/${id}` : API_CITAS;

  try {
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

    // SI EL BACKEND REGRESA ERROR
    if (!res.ok) {
      mostrarError(result.message || 'Error al guardar la cita');
      return;
    }

    // Éxito
    modalCita.hide();
    cargarCitas();

  } catch (error) {
    mostrarError('Error de conexión con el servidor');
  }
}


// ELIMINAR
async function eliminarCita(id) {
  if (!confirm('¿Desea eliminar esta cita?')) return;

  await fetch(`${API_CITAS}/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  if (!manejarRespuestaAuth(res)) return;
  cargarCitas();
}

async function cargarClientesSelect() {
  const res = await fetch(API_CLIENTES, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  if (!manejarRespuestaAuth(res)) return;
  const clientes = await res.json();
  const select = document.getElementById('selectCliente');

  select.innerHTML = '<option value="">Seleccione cliente</option>';

  clientes.forEach(c => {
    select.innerHTML += `<option value="${c.id}">${c.nombre}</option>`;
  });
}

async function cargarServiciosSelect() {
  const res = await fetch(API_SERVICIOS, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  if (!manejarRespuestaAuth(res)) return;
  const servicios = await res.json();
  const select = document.getElementById('selectServicio');

  select.innerHTML = '<option value="">Seleccione servicio</option>';

  servicios.forEach(s => {
    select.innerHTML += `<option value="${s.id}">${s.nombre}</option>`;
  });
}

async function cargarUsuariosSelect() {
  const res = await fetch(`${API_USUARIOS}/available`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  if (!manejarRespuestaAuth(res)) return;
  const usuarios = await res.json();
  const select = document.getElementById('selectUsuario');

  select.innerHTML = '<option value="">Seleccione profesional</option>';

  usuarios
    // .filter(u => u.tipo_usuario === 2)
    .forEach(u => {
      select.innerHTML += `<option value="${u.id}">${u.nombre}</option>`;
    });
}
function mostrarError(mensaje) {
  alert(mensaje);
}