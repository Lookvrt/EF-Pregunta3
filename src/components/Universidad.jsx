import { useState } from 'react';
import { useRequest } from 'alova/client';
import { obtenerLista } from '../api/Instance';
import './Universidad.css';

function Universidad() {
  const [busqueda, setBusqueda] = useState('');

  const {
    loading: cargando,
    data: universidad = [],
    error,
  } = useRequest(obtenerLista);

  const universidadesFiltradas = universidad.filter((u) => {
    const termino = busqueda.toLowerCase();
    const nombre = u.name?.toLowerCase() || '';
    
    return nombre.includes(termino);
  });

  if (cargando) {
    return <p className="estado-mensaje estado-cargando">Cargando...</p>;
  }

  if (error) {
    return <p className="estado-mensaje estado-error">Error: {error.message || error}</p>;
  }

  return (
    <div className="catalogo-contenedor">
      {}
      <input
        type="text"
        className="buscador-input"
        placeholder="Buscar por nombre"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <table className="catalogo-tabla">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>País</th>
            <th>Dominio</th>
            <th>Página Web</th>
          </tr>
        </thead>
        <tbody>
          {universidadesFiltradas.length > 0 ? (
            universidadesFiltradas.slice(0, 30).map((u, index) => (
              <tr key={u.name + index}>
                <td>{u.name}</td>
                <td>{u.country}</td>
                <td>{u.domains}</td>
                <td>{u.web_pages}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="estado-mensaje">
                No se encontraron universidades para "{busqueda}"
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Universidad;
