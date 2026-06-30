const pqrsModel = require('../models/pqrsModel');

// Recibe la petición desde la ruta
const getAll = (req, res) => {
  // Procesa la solicitud
  // Se comunica con el modelo
  const pqrs = pqrsModel.getAll();
  // Envía la respuesta al cliente
  res.status(200).json(pqrs);
};

// Recibe la petición desde la ruta
const getById = (req, res) => {
  // Procesa la solicitud
  const id = parseInt(req.params.id);
  // Se comunica con el modelo
  const pqrs = pqrsModel.getById(id);
  if (!pqrs) {
    // Envía la respuesta al cliente
    return res.status(404).json({ error: 'PQRS no encontrada' });
  }
  // Envía la respuesta al cliente
  res.status(200).json(pqrs);
};

// Recibe la petición desde la ruta
const create = (req, res) => {
  // Procesa la solicitud
  const { tipo, descripcion, solicitante } = req.body;
  if (!tipo || !descripcion || !solicitante) {
    // Envía la respuesta al cliente
    return res.status(400).json({ error: 'tipo, descripcion y solicitante son requeridos' });
  }
  // Se comunica con el modelo
  const nueva = pqrsModel.create({ tipo, descripcion, solicitante });
  // Envía la respuesta al cliente
  res.status(201).json(nueva);
};

// Recibe la petición desde la ruta
const update = (req, res) => {
  // Procesa la solicitud
  const id = parseInt(req.params.id);
  const data = req.body;
  // Se comunica con el modelo
  const actualizada = pqrsModel.update(id, data);
  if (!actualizada) {
    // Envía la respuesta al cliente
    return res.status(404).json({ error: 'PQRS no encontrada' });
  }
  // Envía la respuesta al cliente
  res.status(200).json(actualizada);
};

// Recibe la petición desde la ruta
const remove = (req, res) => {
  // Procesa la solicitud
  const id = parseInt(req.params.id);
  // Se comunica con el modelo
  const eliminada = pqrsModel.remove(id);
  if (!eliminada) {
    // Envía la respuesta al cliente
    return res.status(404).json({ error: 'PQRS no encontrada' });
  }
  // Envía la respuesta al cliente
  res.status(200).json({ mensaje: 'PQRS eliminada correctamente' });
};

module.exports = { getAll, getById, create, update, remove };
