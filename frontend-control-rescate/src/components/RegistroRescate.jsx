import React, { useState } from 'react';

// Función de desinfección para prevenir ataques XSS (elimina etiquetas HTML y caracteres peligrosos)
const sanitizarTexto = (texto) => {
  return texto
    .replace(/<[^>]*>?/gm, '')
    .replace(/[<>"'`]/g, '')
    .trim();
};

export default function RegistroRescate({ onCrearCaso }) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoria, setCategoria] = useState('Perro');
  const [urgencia, setUrgencia] = useState('Media');
  const [estado, setEstado] = useState('Rescatado');
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  const manejarEnvio = async (e) => {
    e.preventDefault();
    const tituloLimpio = sanitizarTexto(titulo);
    const descripcionLimpia = sanitizarTexto(descripcion);

    if (!tituloLimpio || !descripcionLimpia) {
      setMensaje({ tipo: 'error', texto: 'Complete todos los campos con texto válido.' });
      return;
    }

    setEnviando(true);
    setMensaje(null);

    const exito = await onCrearCaso({
      titulo: tituloLimpio,
      descripcion: descripcionLimpia,
      categoria,
      urgencia,
      estado,
    });

    setEnviando(false);
    if (exito) {
      setTitulo('');
      setDescripcion('');
      setCategoria('Perro');
      setUrgencia('Media');
      setEstado('Rescatado');
      setMensaje({ tipo: 'ok', texto: '¡Caso registrado exitosamente en la base de datos!' });
    } else {
      setMensaje({ tipo: 'error', texto: 'Error al registrar el caso. Intente nuevamente.' });
    }
  };

  return (
    <section className="panel form-panel">
      <h2>Registrar Nuevo Animal Rescatado</h2>
      <p className="subtitle">Los datos ingresados son sanitizados automáticamente antes de enviarse a la API.</p>

      {mensaje && (
        <div className={`alert ${mensaje.tipo === 'ok' ? 'alert-ok' : 'alert-err'}`}>
          {mensaje.texto}
        </div>
      )}

      <form onSubmit={manejarEnvio} className="rescate-form">
        <div className="form-group">
          <label>Título del Rescate *</label>
          <input
            type="text"
            placeholder="Ej. Cachorro encontrado en el malecón"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
            maxLength={100}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Categoría *</label>
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              <option value="Perro">Perro</option>
              <option value="Gato">Gato</option>
              <option value="Silvestre">Silvestre</option>
            </select>
          </div>

          <div className="form-group">
            <label>Nivel de Urgencia *</label>
            <select value={urgencia} onChange={(e) => setUrgencia(e.target.value)}>
              <option value="Alta">Alta</option>
              <option value="Media">Media</option>
              <option value="Baja">Baja</option>
            </select>
          </div>

          <div className="form-group">
            <label>Estado Inicial *</label>
            <select value={estado} onChange={(e) => setEstado(e.target.value)}>
              <option value="Rescatado">Rescatado</option>
              <option value="En Tratamiento">En Tratamiento</option>
              <option value="En Adopción">En Adopción</option>
              <option value="Adoptado">Adoptado</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Descripción y Diagnóstico Inicial *</label>
          <textarea
            rows="4"
            placeholder="Detalle las condiciones físicas, ubicación y estado del animal..."
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            required
            maxLength={500}
          />
        </div>

        <button type="submit" className="btn-primary btn-block" disabled={enviando}>
          {enviando ? 'Guardando en MongoDB Atlas...' : 'Guardar Registro de Rescate'}
        </button>
      </form>
    </section>
  );
}
