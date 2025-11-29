async function simulateWordPressService({ pageType }) {
  // Aquí luego usarías la API REST de WordPress con tus credenciales.
  const pages = {
    "landing-crisis-panico": {
      title: "Crisis de Pánico – Atención Inmediata en FLMÉDICA",
      slug: "crisis-panico-atencion-inmediata",
      metaDescription: "Atención inmediata para crisis de pánico con psiquiatras y psicólogos especialistas. Reserva Hora Hoy en FLMÉDICA en Providencia u online.",
      schemaType: "MedicalClinic"
    },
    "landing-terapia-online": {
      title: "Terapia Online con Psiquiatras y Psicólogos – FLMÉDICA",
      slug: "terapia-online-psiquiatras-psicologos",
      metaDescription: "Terapia online segura y confidencial con psiquiatras y psicólogos expertos en salud mental. Atención desde Chile para el mundo.",
      schemaType: "MedicalWebPage"
    }
  };

  const selected = pages[pageType] || pages["landing-crisis-panico"];

  return {
    requestedType: pageType,
    page: selected,
    status: "simulated",
    note: "Conecta este servicio a WordPress REST API para que se publique de verdad."
  };
}

module.exports = { simulateWordPressService };
