const { setLastWorkflow } = require("../db/memoryStore");
const { runFullWorkflowService } = require("../services/workflow.service");

async function runWorkflow(req, res) {
  try {
    const payload = req.body || {};
    const summary = await runFullWorkflowService(payload);
    setLastWorkflow(summary);
    res.json({
      ok: true,
      message: "Workflow ejecutado correctamente (simulado).",
      summary
    });
  } catch (error) {
    console.error("Error en runWorkflow:", error);
    res.status(500).json({
      ok: false,
      message: "Error ejecutando workflow.",
      error: error.message || error.toString()
    });
  }
}

module.exports = { runWorkflow };
