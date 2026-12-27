import { useEffect, useState } from 'react';

const API_URL = 'http://192.168.1.26:8080/index.php';

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({
    id: null, nombre: '', apePaterno: '', apeMaterno: '', user: '', password: '', estado: 1
  });

  const cargarUsuarios = async () => {
    const res = await fetch(API_URL);
    setUsuarios(await res.json());
  };

  useEffect(() => { cargarUsuarios(); }, []);

  const guardar = async (e) => {
    e.preventDefault();
    const metodo = form.id ? 'PUT' : 'POST';
    await fetch(API_URL, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setForm({ id: null, nombre: '', apePaterno: '', apeMaterno: '', user: '', password: '', estado: 1 });
    cargarUsuarios();
  };

  const editar = (u) => setForm({ ...u, password: '' });

  const eliminar = async (id) => {
    await fetch(`${API_URL}?id=${id}`, { method: 'DELETE' });
    cargarUsuarios();
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>CRUD de Usuarios (React + PHP + MariaDB)</h2>
      <form onSubmit={guardar} style={{ marginBottom: 20, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input placeholder="Nombre" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
        <input placeholder="Ape. Paterno" value={form.apePaterno} onChange={e => setForm({ ...form, apePaterno: e.target.value })} required />
        <input placeholder="Ape. Materno" value={form.apeMaterno} onChange={e => setForm({ ...form, apeMaterno: e.target.value })} required />
        <input placeholder="Usuario" value={form.user} onChange={e => setForm({ ...form, user: e.target.value })} required />
        {!form.id && <input type="password" placeholder="Contraseña" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />}
        <button type="submit">{form.id ? 'Actualizar' : 'Registrar'}</button>
      </form>

      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr><th>ID</th><th>Nombre</th><th>Ape. Paterno</th><th>Ape. Materno</th><th>User</th><th>Estado</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td><td>{u.nombre}</td><td>{u.apePaterno}</td><td>{u.apeMaterno}</td><td>{u.user}</td>
              <td>{u.estado == 1 ? 'Activo' : 'Inactivo'}</td>
              <td>
                <button onClick={() => editar(u)}>Editar</button>{' '}
                <button onClick={() => eliminar(u.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
