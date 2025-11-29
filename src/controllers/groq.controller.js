const { simulateGroqService } = require("../services/groq.service");

async function simulateGroq(req, res) {
  try {
    const { prompt, type = "google-ads" } = req.body || {};
    const result = await simulateGroqService({ prompt, type });
    res.json({
      ok: true,
      message: "Simulación de respuesta de IA generada.",
      result
    });
  } catch (error) {
    console.error("Error en simulateGroq:", error);
    res.status(500).json({
      ok: false,
      message: "Error simulando Groq.",
      error: error.message || error.toString()
    });
  }
}

module.exports = { simulateGroq };
