// ============================================================
// mirAI — API Layer
// All n8n fetch calls. Never call fetch() outside this file.
// ============================================================
window.miraiAPI = (() => {
  const cfg = () => window.MIRAI_CONFIG;

  function log(...args) {
    if (cfg().DEBUG) console.log('[mirAI:api]', ...args);
  }

  // Generic fetch with timeout + error handling
  async function request(url, body, timeoutMs = 60000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    log('POST', url);
      const res = await fetch(url, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        mode:    'cors',
        signal:  controller.signal,
        body:    JSON.stringify(body),
      });
    clearTimeout(timer);

    log('Status', res.status, res.statusText);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);

    const text = await res.text();
    log('Response length', text.length);
    if (!text || text.trim() === '' || text === 'null')
      throw new Error('n8n returned empty response');

    let data;
    try { data = JSON.parse(text); }
    catch (e) { throw new Error('n8n returned invalid JSON: ' + text.slice(0, 120)); }

    return data;
  }

  // ── Plan ────────────────────────────────────────────────────
  async function fetchPlan(prompt, sessionId) {
    const raw = await request(
        cfg().N8N_PLAN_WEBHOOK,
        { prompt, session_id: sessionId, user_id: 'user_default', moodboard_urls: [] },
        cfg().PLAN_TIMEOUT_MS
    );

    const data = Array.isArray(raw) ? raw[0] : raw;

    if (!data.days || !Array.isArray(data.days) || data.days.length === 0)
        throw new Error('Plan missing days array. Keys: ' + Object.keys(data).join(', '));

      window.MIRAI_TRIP = data;
      return data;
}

  // ── Approve ─────────────────────────────────────────────────
  async function submitApproval(sessionId, selectedEvents, selectedOutfits) {
    return request(
      cfg().N8N_APPROVE_WEBHOOK,
      { session_id: sessionId, user_id: 'user_default', selected_events: selectedEvents, selected_outfits: selectedOutfits },
      60000
    );
  }

  return { fetchPlan, submitApproval };
})();
