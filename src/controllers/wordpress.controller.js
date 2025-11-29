const { simulateWordPressService } = require("../services/wordpress.service");

async function simulateWordPress(req, res) {
  try {
    const { pageType = "landing-crisis-panico" } = req.body || {};
    const result = await simulateWordPressService({ pageType });
    res.json({
      ok: true,
      message: "Simulación de creación de página en WordPress generada.",
      result
    });
  } catch (error) {
    console.error("Error en simulateWordPress:", error);
    res.status(500).json({
      ok: false,
      message: "Error simulando WordPress.",
      error: error.message || error.toString()
    });
  }
}

module.exports = { simulateWordPress };
