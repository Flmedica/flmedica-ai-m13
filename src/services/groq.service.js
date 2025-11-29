async function simulateGroqService({ prompt, type }) {
  // Aquí deberías conectar a la API real de Groq con GROQ_API_KEY.
  // De momento devolvemos una simulación de texto generado.
  if (type === "google-ads") {
    return {
      headlines: [
        "Psiquiatras y Psicólogos en Providencia – Reserva Hoy",
        "Crisis de Pánico – Atención Inmediata en FLMÉDICA",
        "Terapia Online en Salud Mental – Chile"
      ],
      descriptions: [
        "Atención humana, rápida y profesional en salud mental. Agenda tu hora con psiquiatras y psicólogos certificados.",
        "Terapia online y presencial con enfoque cálido y personalizado. Fonasa y particular."
      ]
    };
  }

  if (type === "workflow-summary") {
    return {
      summary:
        "El sistema FLMÉDICA-AI ha ejecutado el workflow diario: campañas de Google Ads optimizadas, landing de crisis de pánico preparada en WordPress, agenda proyectada a 20 pacientes diarios y métricas listas para revisión del equipo clínico y de marketing."
    };
  }

  return {
    summary: "Respuesta simulada de Groq. Conecta este servicio a la API real para generación avanzada.",
    echoPrompt: prompt || null
  };
}

module.exports = { simulateGroqService };
