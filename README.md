# Proyecto: Tienda de Tecnología (Node.js + MongoDB)

Este proyecto es una aplicación de backend desarrollada para la evaluación final. 
Demuestra la conexión entre Node.js y MongoDB Atlas/Local mediante el uso de Mongoose, 
realizando operaciones CRUD completas.

## Requisitos Previos
* Node.js instalado (v16 o superior).
* MongoDB instalado y corriendo (Local o Atlas).

## Instrucciones de Ejecución

1. **Clonar el repositorio:**
   git clone [PEGA_AQUÍ_TU_LINK_DE_GITHUB]

2. **Instalar dependencias:**
   npm install

3. **Configurar la conexión:**
   El proyecto usa la base de datos `TiendaTecnologia` en `mongodb://127.0.0.1:27017`.

4. **Iniciar el proyecto:**
   npm start o node app.js

## Funcionalidades Incluidas (CRUD)
* **Create:** Inserción de nuevos productos de audio.
* **Read:** Consulta de la lista completa de inventario.
* **Update:** Actualización de precios mediante filtros.
* **Delete:** Eliminación de productos obsoletos.
* **Consulta avanzada:** Filtro de productos con precio mayor a $100 usando el operador `$gt`