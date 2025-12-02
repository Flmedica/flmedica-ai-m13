// ===========================================
// SERVICIO REAL DE GROQ PARA FLMÉDICA-AI M13
// ===========================================

import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

// =======================
// Carga de credenciales
// =======================
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = process.env.GROQ_MODEL || "llama-3.1-8b-instant";

// Validación
if (!GROQ_API_KEY) {
  console.error("❌ ERROR: GROQ_API_KEY no está configurado en Render o .env");
}

// ===========================================
// FUNCIÓN GENERAL PARA EJECUTAR GROQ
// ===========================================

export async function runGroqCompletion(prompt, temperature = 0.6) {
  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: GROQ_MODEL,
        temperature,
        messages: [
          {
            role: "system",
            content:
              "Eres FLMÉDICA-AI, un asistente profesional de psiquiatría, psicología y salud mental.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error("❌ Error en Groq API:", error.response?.data || error.message);
    return "⚠️ Error al conectar con Groq. Verifica tu API Key.";
  }
}

// ===========================================
// MÓDULOS ESPECIALIZADOS M13
// ===========================================

// 🟦 1. GENERADOR DE GOOGLE ADS PROFESIONAL
export async function groqGenerateGoogleAds() {
  const prompt = `
Genera 6 titulares y 4 descripciones profesionales para Google Ads para un centro de salud mental:

Servicios:
- Psiquiatría Adultos
- Crisis de Pánico Atención Inmediata
- Terapia Online
- Atención Fonasa y Particular en Providencia

Formato EXACTO:
HEADLINES:
- ...
- ...
(6 ítems)

DESCRIPTIONS:
- ...
- ...
(4 ítems)
`;

  return await runGroqCompletion(prompt);
}

// 🟩 2. RESUMEN DEL WORKFLOW DIARIO (Agenda + Ads + SEO)
export async function groqDailyWorkflowSummary() {
  const prompt = `
Genera un resumen ejecutivo del workflow diario de marketing:
- Google Ads optimizados
- SEO actualizado
- Competencia analizada
- Agenda ajustada a 20 pacientes diarios

Formato:
"Resumen:"
`;

  return await runGroqCompletion(prompt);
}

// 🟧 3. GENERADOR PERSONALIZADO
export async function groqCustom(prompt) {
  return await runGroqCompletion(prompt);
}
