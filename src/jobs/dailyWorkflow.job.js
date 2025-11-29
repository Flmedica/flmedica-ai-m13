const { runFullWorkflowService } = require("../services/workflow.service");
const { setLastWorkflow } = require("../db/memoryStore");

function scheduleDailyWorkflow() {
  console.log("⏰ Simulación: workflow diario programado a las 06:00 AM (cron real pendiente).");

  // Simulación: ejecutamos una vez al arrancar.
  runFullWorkflowService()
    .then((summary) => {
      setLastWorkflow(summary);
      console.log("✅ Workflow inicial ejecutado al iniciar el servidor (simulado).");
    })
    .catch((err) => {
      console.error("Error ejecutando workflow inicial:", err);
    });

  // Aquí luego puedes integrar node-cron para ejecuciones reales cada día.
}

module.exports = { scheduleDailyWorkflow };
