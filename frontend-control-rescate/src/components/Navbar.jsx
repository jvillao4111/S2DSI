import React from 'react';

export default function Navbar({ vistaActiva, setVistaActiva, totalCasos }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="logo-icon">🐾</span>
        <div>
          <h1>Refugio &amp; Control de Rescates</h1>
          <small>Sistema Integral de Gestión Veterinaria</small>
        </div>
      </div>

      <nav className="navbar-links">
        <button
          className={vistaActiva === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setVistaActiva('dashboard')}
        >
          📊 Dashboard
        </button>
        <button
          className={vistaActiva === 'registro' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setVistaActiva('registro')}
        >
          ➕ Registrar Rescate
        </button>
        <button
          className={vistaActiva === 'listado' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setVistaActiva('listado')}
        >
          📋 Listado ({totalCasos})
        </button>
      </nav>
    </header>
  );
}
