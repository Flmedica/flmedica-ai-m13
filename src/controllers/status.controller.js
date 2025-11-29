const { getMemoryState } = require("../db/memoryStore");

function getStatus(req, res) {
  const memory = getMemoryState();
  res.json({
    ok: true,
    system: "FLMÉDICA-AI v12.0 – Backend M13",
    uptimeSeconds: process.uptime(),
    lastWorkflow: memory.lastWorkflow || null,
    lastRunAt: memory.lastRunAt || null
  });
}

module.exports = { getStatus };
