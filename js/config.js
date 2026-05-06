// ============================================================
// mirAI — Config
// Edit this file only. Never hardcode URLs elsewhere.
// ============================================================
window.MIRAI_CONFIG = {
  // n8n Production webhook URLs
  N8N_PLAN_WEBHOOK:         "https://mirai-snyco.app.n8n.cloud/webhook/mirai-plan",
  N8N_APPROVE_WEBHOOK:      "https://mirai-snyco.app.n8n.cloud/webhook/mirai-approve",

  // Mode
  DEMO_MODE: false,  // true = always use canned data
  DEBUG:     true,   // true = console logs; set false before final demo

  // Timeouts
  PLAN_TIMEOUT_MS:   180000, // 3 min — Claude + research is slow
  OUTFIT_TIMEOUT_MS:  15000, // 15s per outfit detail call
};
