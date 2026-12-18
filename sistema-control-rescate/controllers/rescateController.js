const CasoRescate = require('../models/CasoRescate');

// GET: Obtener todos los casos
exports.obtenerCasos = async (req, res) => {
  try {
    const casos = await CasoRescate.find().sort({ createdAt: -1 });
    res.status(200).json({ total: casos.length, datos: casos });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los casos', error: error.message });
  }
};

// GET: Obtener un caso por ID
exports.obtenerCasoPorId = async (req, res) => {
  try {
    const caso = await CasoRescate.findById(req.params.id);
    if (!caso) return res.status(404).json({ mensaje: 'Caso de rescate no encontrado' });
    res.status(200).json(caso);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al buscar el caso', error: error.message });
  }
};

// POST: Crear un nuevo caso
exports.crearCaso = async (req, res) => {
  try {
    const nuevoCaso = new CasoRescate(req.body);
    const casoGuardado = await nuevoCaso.save();
    res.status(201).json({ mensaje: 'Caso creado exitosamente', datos: casoGuardado });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear el caso', error: error.message });
  }
};

// PUT: Actualizar un caso
exports.actualizarCaso = async (req, res) => {
  try {
    const casoActualizado = await CasoRescate.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!casoActualizado) return res.status(404).json({ mensaje: 'Caso no encontrado' });
    res.status(200).json({ mensaje: 'Caso actualizado', datos: casoActualizado });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar el caso', error: error.message });
  }
};

// DELETE: Eliminar un caso
exports.eliminarCaso = async (req, res) => {
  try {
    const casoEliminado = await CasoRescate.findByIdAndDelete(req.params.id);
    if (!casoEliminado) return res.status(404).json({ mensaje: 'Caso no encontrado' });
    res.status(200).json({ mensaje: 'Caso eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el caso', error: error.message });
  }
};
