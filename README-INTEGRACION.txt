INTEGRACIÓN FRONTEND (DASHBOARD) + BACKEND (M13)

1. Levanta el backend:
   cd server
   npm install
   npm run dev

   El backend quedará en: http://localhost:4000

2. Abre tu dashboard HTML (el que ya generamos antes) en un entorno donde
   pueda hacer peticiones a http://localhost:4000 (idealmente servido por un
   servidor estático o el mismo Node en otra ruta).

3. Desde el frontend podrás llamar a:
   - GET  /api/status
   - POST /api/workflow/run
   - POST /api/google-ads/simulate
   - POST /api/wordpress/simulate
   - POST /api/groq/simulate

4. Más adelante podemos ajustar tu `main.js` del dashboard para que el botón
   "Ejecutar todo" llame a /api/workflow/run y pinte los resultados reales
   en vez de usar solo simulaciones dentro del navegador.
