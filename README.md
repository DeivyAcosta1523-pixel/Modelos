# Componentes básicos de una web MVC

## 1. ¿Quién recibe la petición HTTP y la envía al controlador?

**El enrutador (Router).** Es como un recepcionista: cuando llega una petición (ej. `GET /usuarios`), el enrutador mira la URL y decide qué controlador va a manejar ese pedido. Sin el enrutador, el servidor no sabría qué código ejecutar para cada dirección. Funciona así: el servidor web recibe la petición, se la pasa al enrutador, y este busca en una tabla de rutas para ver a qué controlador se la tiene que entregar.

## 2. ¿Quién se comunica con la base de datos?

**El modelo (Model).** Es la capa que habla directamente con la base de datos. El controlador nunca toca la BD directamente; en lugar de eso, le pide los datos al modelo. El modelo ejecuta las consultas (SELECT, INSERT, UPDATE, DELETE) y devuelve la información ya procesada. Si cambias de base de datos (ej. de MySQL a PostgreSQL), solo tocas el modelo, el resto de la app sigue igual.

## 3. ¿Quién envía la respuesta HTTP al cliente?

**La vista (View).** El controlador procesa la petición, obtiene los datos del modelo y luego se los pasa a la vista. La vista toma esos datos, los pinta en el formato adecuado (una página HTML, un JSON para una API, etc.) y los envía como respuesta HTTP al navegador o cliente que hizo la solicitud. En una API moderna, la vista suele ser simplemente un JSON que se devuelve directamente.

---

**Flujo resumido:**  
`Petición → Router → Controlador → Modelo (BD) → Controlador → Vista → Respuesta`

## 4. Códigos de respuesta HTTP según el método

Cada método HTTP tiene un código de estado típico que el servidor devuelve cuando todo sale bien:

| Método | Código | Significado |
|--------|--------|-------------|
| GET    | 200    | OK — el servidor devuelve los datos solicitados |
| POST   | 201    | Created — el recurso se creó correctamente |
| PUT    | 200    | OK — el recurso se actualizó correctamente |
| DELETE | 200    | OK — el recurso se eliminó correctamente |
