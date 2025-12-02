// ===========================================
// CONTROLADOR GROQ - FLMÉDICA-AI M13
// ===========================================

import {
  groqGenerateGoogleAds,
  groqDailyWorkflowSummary,
  groqCustom,
} from "../services/groq.service.js";

// -----------------------------
// 1) Google Ads: textos IA
// POST /api/groq/ads
// -----------------------------
export async function groqAdsController(req, res) {
  try {
    const result = await groqGenerateGoogleAds();

    return res.json({
      ok: true,
      source: "groq",
      type: "google-ads",
      result,
    });
  } catch (error) {
    console.error("❌ Error en groqAdsController:", error);
    return res.status(500).json({
      ok: false,
      message: "Error generando anuncios con Groq.",
    });
  }
}

// -----------------------------------
// 2) Resumen Workflow Diario M13
// POST /api/groq/workflow-summary
// -----------------------------------
export async function groqWorkflowSummaryController(req, res) {
  try {
    const result = await groqDailyWorkflowSummary();

    return res.json({
      ok: true,
      source: "groq",
      type: "workflow-summary",
      result,
    });
  } catch (error) {
    console.error("❌ Error en groqWorkflowSummaryController:", error);
    return res.status(500).json({
      ok: false,
      message: "Error generando resumen del workflow con Groq.",
    });
  }
}

// -----------------------------------
// 3) Custom: prompt que envíes desde el panel
// POST /api/groq/custom
// body: { prompt: "texto..." }
// -----------------------------------
export async function groqCustomController(req, res) {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        ok: false,
        message: "Falta el campo 'prompt' en el body.",
      });
    }

    const result = await groqCustom(prompt);

    return res.json({
      ok: true,
      source: "groq",
      type: "custom",
      result,
    });
  } catch (error) {
    console.error("❌ Error en groqCustomController:", error);
    return res.status(500).json({
      ok: false,
      message: "Error ejecutando prompt personalizado con Groq.",
    });
  }
}
