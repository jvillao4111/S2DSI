const express = require('express');
const router = express.Router();
const {
  obtenerCasos,
  obtenerCasoPorId,
  crearCaso,
  actualizarCaso,
  eliminarCaso
} = require('../controllers/rescateController');

router.route('/')
  .get(obtenerCasos)
  .post(crearCaso);

router.route('/:id')
  .get(obtenerCasoPorId)
  .put(actualizarCaso)
  .delete(eliminarCaso);

module.exports = router;
