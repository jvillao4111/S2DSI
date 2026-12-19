import React from 'react';

export default function Dashboard({ casos, cargando, onIrARegistro }) {
  const total = casos.length;
  const urgenciaAlta = casos.filter((c) => c.urgencia === 'Alta').length;
  const enTratamiento = casos.filter((c) => c.estado === 'En Tratamiento').length;
  const adoptados = casos.filter((c) => c.estado === 'Adoptado').length;

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Panel de Control (Dashboard)</h2>
          <p className="subtitle">Resumen en tiempo real de los ingresos y atención del refugio</p>
        </div>
        <button className="btn-primary" onClick={onIrARegistro}>
          + Nuevo Ingreso
        </button>
      </div>

      {cargando ? (
        <div className="loader">Sincronizando datos con la nube...</div>
      ) : (
        <>
          <div className="kpi-grid">
            <div className="kpi-card blue">
              <span className="kpi-label">Total de Rescates</span>
              <strong className="kpi-value">{total}</strong>
            </div>
            <div className="kpi-card red">
              <span className="kpi-label">Urgencia Alta</span>
              <strong className="kpi-value">{urgenciaAlta}</strong>
            </div>
            <div className="kpi-card amber">
              <span className="kpi-label">En Tratamiento</span>
              <strong className="kpi-value">{enTratamiento}</strong>
            </div>
            <div className="kpi-card green">
              <span className="kpi-label">Adoptados</span>
              <strong className="kpi-value">{adoptados}</strong>
            </div>
          </div>

          <div className="recent-box">
            <h3>Últimos ingresos reportados</h3>
            {casos.length === 0 ? (
              <p className="empty-msg">Aún no hay casos registrados. Crea el primero desde "Registrar Rescate".</p>
            ) : (
              <ul className="recent-list">
                {casos.slice(0, 4).map((caso) => (
                  <li key={caso._id} className="recent-item">
                    <div>
                      <strong>{caso.titulo}</strong>
                      <span className="tag-cat">{caso.categoria}</span>
                    </div>
                    <span className={`badge badge-${caso.estado.toLowerCase().replace(/\s+/g, '-')}`}>
                      {caso.estado}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </section>
  );
}
