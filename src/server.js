require("dotenv").config();
const express = require("express");
const cors = require("cors");
const routes = require("./routes");
const { scheduleDailyWorkflow } = require("./jobs/dailyWorkflow.job");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);

// Ruta raíz simple
app.get("/", (req, res) => {
  res.json({
    ok: true,
    name: "FLMÉDICA-AI M13 Backend",
    message: "Motor central operativo. Usa /api/status para más detalles."
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 FLMÉDICA-AI backend escuchando en http://localhost:${PORT}`);
  scheduleDailyWorkflow();
});
