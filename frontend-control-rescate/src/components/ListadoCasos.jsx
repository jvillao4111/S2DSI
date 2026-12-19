import React, { useState } from 'react';

export default function ListadoCasos({ casos, cargando, onActualizarEstado, onEliminarCaso, onRecargar }) {
  const [filtroCategoria, setFiltroCategoria] = useState('Todos');

  const casosFiltrados =
    filtroCategoria === 'Todos'
      ? casos
      : casos.filter((c) => c.categoria === filtroCategoria);

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Listado de Casos Registrados</h2>
          <p className="subtitle">Gestione el estado clínico o elimine expedientes de la base de datos</p>
        </div>

        <div className="filter-bar">
          <select value={filtroCategoria} onChange={(e) => setFiltroCategoria(e.target.value)}>
            <option value="Todos">Todas las categorías</option>
            <option value="Perro">Perro</option>
            <option value="Gato">Gato</option>
            <option value="Silvestre">Silvestre</option>
          </select>
          <button className="btn-secondary" onClick={onRecargar}>
            🔄 Actualizar
          </button>
        </div>
      </div>

      {cargando ? (
        <div className="loader">Cargando expedientes desde la nube...</div>
      ) : casosFiltrados.length === 0 ? (
        <p className="empty-msg">No se encontraron casos registrados para mostrar.</p>
      ) : (
        <div className="cards-grid">
          {casosFiltrados.map((caso) => (
            <article key={caso._id} className="case-card">
              <div className="card-top">
                <span className="tag-cat">{caso.categoria}</span>
                <span className={`urgency urgency-${caso.urgencia.toLowerCase()}`}>
                  Urgencia {caso.urgencia}
                </span>
              </div>

              <h3>{caso.titulo}</h3>
              <p className="case-desc">{caso.descripcion}</p>

              <div className="card-controls">
                <label>Estado actual:</label>
                <select
                  value={caso.estado}
                  onChange={(e) => onActualizarEstado(caso._id, e.target.value)}
                  className="status-select"
                >
                  <option value="Rescatado">Rescatado</option>
                  <option value="En Tratamiento">En Tratamiento</option>
                  <option value="En Adopción">En Adopción</option>
                  <option value="Adoptado">Adoptado</option>
                </select>
              </div>

              <div className="card-footer">
                <small>
                  {caso.createdAt ? new Date(caso.createdAt).toLocaleDateString() : 'Reciente'}
                </small>
                <button
                  className="btn-danger"
                  onClick={() => onEliminarCaso(caso._id, caso.titulo)}
                >
                  🗑️ Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
