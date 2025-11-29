const { simulateGoogleAdsService } = require("../services/googleads.service");

async function simulateGoogleAds(req, res) {
  try {
    const { objective = "20 pacientes diarios" } = req.body || {};
    const result = await simulateGoogleAdsService({ objective });
    res.json({
      ok: true,
      message: "Simulación de Google Ads generada.",
      result
    });
  } catch (error) {
    console.error("Error en simulateGoogleAds:", error);
    res.status(500).json({
      ok: false,
      message: "Error simulando Google Ads.",
      error: error.message || error.toString()
    });
  }
}

module.exports = { simulateGoogleAds };
