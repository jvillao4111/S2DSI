const mongoose = require('mongoose');

const CasoRescateSchema = new mongoose.Schema({
  codigoCaso: {
    type: String,
    required: [true, 'El código del caso es obligatorio'],
    unique: true,
    trim: true
  },
  tipoIncidente: {
    type: String,
    required: [true, 'El tipo de incidente es obligatorio'],
    enum: ['Inundación', 'Incendio', 'Accidente Vehicular', 'Búsqueda en Montaña', 'Otro']
  },
  ubicacion: {
    type: String,
    required: [true, 'La ubicación es obligatoria']
  },
  prioridad: {
    type: String,
    enum: ['Baja', 'Media', 'Alta', 'Crítica'],
    default: 'Media'
  },
  estado: {
    type: String,
    enum: ['Pendiente', 'En Proceso', 'Resuelto', 'Cancelado'],
    default: 'Pendiente'
  },
  unidadAsignada: {
    type: String,
    default: 'Sin asignar'
  },
  descripcion: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('CasoRescate', CasoRescateSchema);
