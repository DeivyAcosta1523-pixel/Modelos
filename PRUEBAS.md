# Pruebas de funcionamiento — API PQRS

## 1. Crear una PQRS (POST)

```bash
curl -X POST http://localhost:3000/pqrs \
  -H "Content-Type: application/json" \
  -d '{"tipo": "Queja", "descripcion": "Servicio muy lento", "solicitante": "Juan Pérez"}'
```

**Respuesta esperada:** `201 Created`
```json
{
  "id": 1,
  "tipo": "Queja",
  "descripcion": "Servicio muy lento",
  "solicitante": "Juan Pérez"
}
```

---

## 2. Consultar todas las PQRS (GET)

```bash
curl http://localhost:3000/pqrs
```

**Respuesta esperada:** `200 OK`
```json
[
  {
    "id": 1,
    "tipo": "Queja",
    "descripcion": "Servicio muy lento",
    "solicitante": "Juan Pérez"
  }
]
```

---

## 3. Consultar una PQRS por ID (GET)

```bash
curl http://localhost:3000/pqrs/1
```

**Respuesta esperada:** `200 OK`
```json
{
  "id": 1,
  "tipo": "Queja",
  "descripcion": "Servicio muy lento",
  "solicitante": "Juan Pérez"
}
```

Si el ID no existe:

```bash
curl http://localhost:3000/pqrs/999
```

**Respuesta esperada:** `404 Not Found`
```json
{
  "error": "PQRS no encontrada"
}
```

---

## 4. Actualizar una PQRS (PUT)

```bash
curl -X PUT http://localhost:3000/pqrs/1 \
  -H "Content-Type: application/json" \
  -d '{"descripcion": "Servicio muy lento - ya se solucionó"}'
```

**Respuesta esperada:** `200 OK`
```json
{
  "id": 1,
  "tipo": "Queja",
  "descripcion": "Servicio muy lento - ya se solucionó",
  "solicitante": "Juan Pérez"
}
```

---

## 5. Eliminar una PQRS (DELETE)

```bash
curl -X DELETE http://localhost:3000/pqrs/1
```

**Respuesta esperada:** `200 OK`
```json
{
  "mensaje": "PQRS eliminada correctamente"
}
```

---

## Resumen de códigos de respuesta

| Operación | Código | Descripción |
|-----------|--------|-------------|
| GET /pqrs | 200 | Lista todas las PQRS |
| GET /pqrs/:id | 200 | PQRS encontrada |
| GET /pqrs/:id | 404 | PQRS no encontrada |
| POST /pqrs | 201 | PQRS creada correctamente |
| POST /pqrs | 400 | Faltan campos requeridos |
| PUT /pqrs/:id | 200 | PQRS actualizada |
| PUT /pqrs/:id | 404 | PQRS no encontrada |
| DELETE /pqrs/:id | 200 | PQRS eliminada |
| DELETE /pqrs/:id | 404 | PQRS no encontrada |
