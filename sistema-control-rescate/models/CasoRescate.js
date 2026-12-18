const mongoose = require('mongoose');

const CasoRescateSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El título del rescate es obligatorio'],
    trim: true
  },
  descripcion: {
    type: String,
    required: [true, 'La descripción es obligatoria']
  },
  categoria: {
    type: String,
    required: [true, 'La categoría es obligatoria'],
    enum: ['Perro', 'Gato', 'Silvestre']
  },
  urgencia: {
    type: String,
    enum: ['Alta', 'Media', 'Baja'],
    default: 'Media'
  },
  estado: {
    type: String,
    enum: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'],
    default: 'Rescatado'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Rescate', CasoRescateSchema);
