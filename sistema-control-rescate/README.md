markdown
# Sistema de Control de Rescate - Backend API REST

Arquitectura del servidor y base de datos para la gestión de casos de rescate, desarrollada con **Node.js**, **Express** y **MongoDB (Mongoose)**.

## 📋 Requisitos Previos
- Node.js (v18 o superior)
- Cuenta en MongoDB Atlas o instancia local de MongoDB

## ⚙️ Instalación y Configuración

1. Clonar el repositorio y ubicarse en la rama de desarrollo:
   ```bash
   git checkout feature/backend-api
   ```

2. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```

3. Configurar las variables de entorno:
   Cree un archivo `.env` en la raíz del proyecto tomando como base `.env.example`:
   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/control_rescate?retryWrites=true&w=majority
   ```

4. Iniciar el servidor:
   ```bash
   node server.js
   ```

## 🏗️ Estructura del Proyecto
- `config/db.js`: Configuración de conexión a MongoDB.
- `models/CasoRescate.js`: Esquema y validaciones del modelo de datos.
- `controllers/rescateController.js`: Lógica de negocio para las operaciones CRUD.
- `routes/rescateRoutes.js`: Definición de endpoints RESTful.
- `server.js`: Punto de entrada de la aplicación y configuración de middlewares.

## 🔗 Endpoints Disponibles

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/rescates` | Obtiene todos los casos de rescate registrados |
| `GET` | `/api/rescates/:id` | Obtiene un caso de rescate específico por su ID |
| `POST` | `/api/rescates` | Registra un nuevo caso de rescate |
| `PUT` | `/api/rescates/:id` | Actualiza los datos de un caso existente |
| `DELETE` | `/api/rescates/:id` | Elimina un caso de rescate por su ID |