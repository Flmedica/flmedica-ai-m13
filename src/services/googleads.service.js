async function simulateGoogleAdsService({ objective }) {
  // Aquí después conectarías a la API real de Google Ads.
  const campaigns = [
    { name: "URGENCIAS-PSICOLOGICAS", budget: 150000, expectedPatientsPerDay: "6-8" },
    { name: "TERAPIA-ONLINE", budget: 120000, expectedPatientsPerDay: "4-5" },
    { name: "PSIQUIATRIA-ESPECIALIZADA", budget: 130000, expectedPatientsPerDay: "4-5" },
    { name: "REMARKETING", budget: 100000, expectedPatientsPerDay: "1-2" }
  ];

  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);

  return {
    objective,
    campaigns,
    totalBudget,
    ctr: 3.54,
    ctrVsCompetencia: 0.35,
    conversionRateExpected: 0.062
  };
}

module.exports = { simulateGoogleAdsService };
