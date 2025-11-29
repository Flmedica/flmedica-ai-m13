const express = require("express");
const router = express.Router();

const { getStatus } = require("../controllers/status.controller");
const { runWorkflow } = require("../controllers/workflow.controller");
const { simulateGoogleAds } = require("../controllers/googleads.controller");
const { simulateWordPress } = require("../controllers/wordpress.controller");
const { simulateGroq } = require("../controllers/groq.controller");

router.get("/status", getStatus);
router.post("/workflow/run", runWorkflow);
router.post("/google-ads/simulate", simulateGoogleAds);
router.post("/wordpress/simulate", simulateWordPress);
router.post("/groq/simulate", simulateGroq);

module.exports = router;
