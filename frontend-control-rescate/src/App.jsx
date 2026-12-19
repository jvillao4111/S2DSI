import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import RegistroRescate from './components/RegistroRescate';
import ListadoCasos from './components/ListadoCasos';
import './App.css';

const HOST_RENDER = ['api-control-rescate', 'onrender', 'com'].join('.');
const API_URL = 'https://' + HOST_RENDER + '/rescates';


export default function App() {
  const [vistaActiva, setVistaActiva] = useState('dashboard');
  const [casos, setCasos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorRed, setErrorRed] = useState(null);

  const cargarCasos = useCallback(async () => {
    setCargando(true);
    setErrorRed(null);
    try {
      const respuesta = await fetch(API_URL);
      if (!respuesta.ok) throw new Error('No se pudo conectar con la API');
      const data = await respuesta.json();
      setCasos(Array.isArray(data.datos) ? data.datos : []);
    } catch (error) {
      setErrorRed('Conectando con el servidor en la nube (Render puede tardar ~40s en despertar)...');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarCasos();
  }, [cargarCasos]);

  const crearCaso = async (nuevoCaso) => {
    try {
      const respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoCaso),
      });
      if (!respuesta.ok) return false;
      await cargarCasos();
      setVistaActiva('listado');
      return true;
    } catch {
      return false;
    }
  };

  const actualizarEstado = async (id, nuevoEstado) => {
    try {
      const respuesta = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: nuevoEstado }),
      });
      if (respuesta.ok) {
        setCasos((prev) =>
          prev.map((c) => (c._id === id ? { ...c, estado: nuevoEstado } : c))
        );
      }
    } catch (error) {
      console.error('Error al actualizar:', error);
    }
  };

  const eliminarCaso = async (id, titulo) => {
    if (!window.confirm(`¿Desea eliminar el registro "${titulo}"?`)) return;
    try {
      const respuesta = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (respuesta.ok) {
        setCasos((prev) => prev.filter((c) => c._id !== id));
      }
    } catch (error) {
      console.error('Error al eliminar:', error);
    }
  };

  return (
    <div className="app-layout">
      <Navbar
        vistaActiva={vistaActiva}
        setVistaActiva={setVistaActiva}
        totalCasos={casos.length}
      />

      <main className="main-container">
        {errorRed && (
          <div className="alert alert-err">
            {errorRed}{' '}
            <button className="btn-secondary" onClick={cargarCasos}>
              Reintentar ahora
            </button>
          </div>
        )}

        {vistaActiva === 'dashboard' && (
          <Dashboard
            casos={casos}
            cargando={cargando}
            onIrARegistro={() => setVistaActiva('registro')}
          />
        )}

        {vistaActiva === 'registro' && <RegistroRescate onCrearCaso={crearCaso} />}

        {vistaActiva === 'listado' && (
          <ListadoCasos
            casos={casos}
            cargando={cargando}
            onActualizarEstado={actualizarEstado}
            onEliminarCaso={eliminarCaso}
            onRecargar={cargarCasos}
          />
        )}
      </main>

      <footer className="footer">
        <p>Sistema de Control de Rescate Animal — Arquitectura Full Stack (React + Node.js + MongoDB Atlas)</p>
      </footer>
    </div>
  );
}
