function cargarMenu() {
  const token = localStorage.getItem('token');
  if (!token) return;

  const payload = JSON.parse(atob(token.split('.')[1]));

  if (payload.tipo_usuario === 1) {
    document.getElementById('menuUsuarios').classList.remove('d-none');
  }
}
