// Simulación de registros del sistema (base de datos en memoria)
// El modelo solo gestiona datos, sin enviar respuestas HTTP
let pqrsList = [];
let nextId = 1;

// Simula una consulta a base de datos: obtiene todos los registros
const getAll = () => pqrsList;

// Simula una consulta a base de datos: obtiene un registro por ID
const getById = (id) => pqrsList.find(item => item.id === id);

// Simula una inserción en base de datos: crea un nuevo registro
const create = (data) => {
  const newPqrs = { id: nextId++, ...data };
  pqrsList.push(newPqrs);
  return newPqrs;
};

// Simula una actualización en base de datos: modifica un registro existente
const update = (id, data) => {
  const index = pqrsList.findIndex(item => item.id === id);
  if (index === -1) return null;
  pqrsList[index] = { ...pqrsList[index], ...data };
  return pqrsList[index];
};

// Simula una eliminación en base de datos: borra un registro
const remove = (id) => {
  const index = pqrsList.findIndex(item => item.id === id);
  if (index === -1) return false;
  pqrsList.splice(index, 1);
  return true;
};

// Códigos de respuesta HTTP usados por el controlador:
// GET    → 200 (OK)
// POST   → 201 (Created)
// PUT    → 200 (OK)
// DELETE → 200 (OK)
// Error  → 500 (Error del servidor)

module.exports = { getAll, getById, create, update, remove };
