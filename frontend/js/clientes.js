let modalCliente;

function abrirModalCliente() {
  clienteId.value = '';
  nombreCliente.value = '';
  telefonoCliente.value = '';
  notasCliente.value = '';

  modalCliente = new bootstrap.Modal(document.getElementById('modalCliente'));
  modalCliente.show();
}

async function cargarClientes() {
  document.getElementById('titulo').innerText = 'Clientes';

  const res = await fetch(API_CLIENTES, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });
  if (!manejarRespuestaAuth(res)) return;

  const clientes = await res.json();

  let html = `
    <button class="btn btn-success mb-3" onclick="abrirModalCliente()">Nuevo Cliente</button>

    <table class="table table-bordered table-striped">
      <thead class="table-dark">
        <tr>
          <th>Nombre</th>
          <th>Teléfono</th>
          <th>Notas</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
  `;

  clientes.forEach(c => {
    html += `
      <tr>
        <td>${c.nombre}</td>
        <td>${c.telefono}</td>
        <td>${c.notas || ''}</td>
        <td>
          <button class="btn btn-sm btn-secondary" onclick="editarCliente(${c.id})">Editar</button>
        </td>
      </tr>
    `;
  });

  html += '</tbody></table>';

  document.getElementById('contenido').innerHTML = html;
}

async function editarCliente(id) {
  const res = await fetch(`${API_CLIENTES}/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });
  if (!manejarRespuestaAuth(res)) return;

  const c = await res.json();

  clienteId.value = c.id;
  nombreCliente.value = c.nombre;
  telefonoCliente.value = c.telefono;
  notasCliente.value = c.notas || '';

  modalCliente = new bootstrap.Modal(document.getElementById('modalCliente'));
  modalCliente.show();
}

async function guardarCliente() {
  const id = clienteId.value;

  const data = {
    nombre: nombreCliente.value,
    telefono: telefonoCliente.value,
    notas: notasCliente.value
  };

  if (!data.nombre || !data.telefono) {
    alert('Nombre y teléfono son obligatorios');
    return;
  }

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_CLIENTES}/${id}` : API_CLIENTES;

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
      mostrarError(result.message || 'Error al guardar cliente');
      return;
    }

  modalCliente.hide();
  cargarClientes();
}

function mostrarError(mensaje) {
  alert(mensaje);
}