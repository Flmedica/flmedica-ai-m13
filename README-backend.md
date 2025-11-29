# FLMÉDICA-AI v12.0 – Backend Full-Stack (M13)

Este backend es el **Motor Central (M13)** para tu sistema FLMÉDICA-AI.

## Tecnologías

- Node.js + Express
- Arquitectura modular por servicios
- Endpoints para:
  - Workflow general
  - Google Ads (simulado, listo para conectar API real)
  - WordPress (simulado, listo para WP REST API)
  - Groq (simulado, listo para conectar a la API real)
- Job diario de ejemplo (workflow a las 06:00 AM – simulado)

## Estructura

- `src/server.js` – Punto de entrada del backend
- `src/routes/` – Rutas HTTP (REST API)
- `src/controllers/` – Lógica de cada módulo
- `src/services/` – Integración con APIs (Google Ads, WP, Groq)
- `src/jobs/` – Tareas programadas
- `src/db/` – Capa de persistencia (simulada, lista para reemplazar con BD real)
- `.env.example` – Variables de entorno que debes rellenar

## Requisitos

1. Tener Node.js instalado (v18+ recomendado).
2. Crear un archivo `.env` basado en `.env.example`.
3. Instalar dependencias y ejecutar el servidor.

## Comandos básicos

```bash
cd server
npm install
npm run dev   # desarrollo con nodemon
# o
npm start     # producción simple
```

El servidor quedará escuchando en: `http://localhost:4000` (por defecto).

Puedes probar el estado del sistema desde el navegador o Postman:
- `GET http://localhost:4000/api/status`
- `POST http://localhost:4000/api/workflow/run`
