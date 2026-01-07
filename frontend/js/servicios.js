let modalServicio;

function abrirModalServicio() {
  servicioId.value = '';
  nombreServicio.value = '';
  categoriaServicio.value = '';
  descripcionServicio.value = '';

  modalServicio = new bootstrap.Modal(document.getElementById('modalServicio'));
  modalServicio.show();
}

async function cargarServicios() {
  document.getElementById('titulo').innerText = 'Servicios';

  const res = await fetch(API_SERVICIOS, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });
  if (!manejarRespuestaAuth(res)) return;

  const servicios = await res.json();

  let html = `
    <button class="btn btn-success mb-3" onclick="abrirModalServicio()">Nuevo Servicio</button>

    <table class="table table-bordered table-striped">
      <thead class="table-dark">
        <tr>
          <th>Nombre</th>
          <th>Categoría</th>
          <th>Descripción</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
  `;

  servicios.forEach(s => {
    html += `
      <tr>
        <td>${s.nombre}</td>
        <td>${s.categoria}</td>
        <td>${s.descripcion || ''}</td>
        <td>
          <button class="btn btn-sm btn-secondary" onclick="editarServicio(${s.id})">Editar</button>
        </td>
      </tr>
    `;
  });

  html += '</tbody></table>';

  document.getElementById('contenido').innerHTML = html;
}

async function editarServicio(id) {
  const res = await fetch(`${API_SERVICIOS}/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });
  if (!manejarRespuestaAuth(res)) return;

  const s = await res.json();

  servicioId.value = s.id;
  nombreServicio.value = s.nombre;
  categoriaServicio.value = s.categoria;
  descripcionServicio.value = s.descripcion || '';

  modalServicio = new bootstrap.Modal(document.getElementById('modalServicio'));
  modalServicio.show();
}

async function guardarServicio() {
  const id = servicioId.value;

  const data = {
    nombre: nombreServicio.value,
    categoria: categoriaServicio.value,
    descripcion: descripcionServicio.value
  };

  if (!data.nombre || !data.categoria) {
    alert('Nombre y categoría son obligatorios');
    return;
  }

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_SERVICIOS}/${id}` : API_SERVICIOS;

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

    if (!res.ok) {
      alert(result.message || 'Error al guardar servicio');
      return;
    }

    modalServicio.hide();
    cargarServicios();

  } catch (error) {
    alert('Error de conexión con el servidor');
  }
}
