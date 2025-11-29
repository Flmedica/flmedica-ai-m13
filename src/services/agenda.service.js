function calculateAgenda() {
  const target = 20;
  const current = 18;

  const distribution = [
    { channel: "Google Ads", value: 10, percent: 0.5 },
    { channel: "SEO orgánico", value: 5, percent: 0.25 },
    { channel: "Remarketing", value: 2, percent: 0.1 },
    { channel: "Urgencias", value: 1, percent: 0.15 }
  ];

  const byHour = [
    { slot: "09:00–12:00", patients: 4 },
    { slot: "14:00–16:00", patients: 3 },
    { slot: "16:00–19:00", patients: 6 }
  ];

  return {
    target,
    current,
    distribution,
    byHour,
    crisisCampaignActive: true,
    avgResponseTimeMinutes: 15
  };
}

module.exports = { calculateAgenda };
