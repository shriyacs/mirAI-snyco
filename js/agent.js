// ============================================================
// mirAI — Agent
// State machine, thinking stream, and plan orchestration.
// ============================================================
window.miraiAgent = (() => {
  const cfg = () => window.MIRAI_CONFIG;
  let _currentTrip  = null;
  let _sessionId    = null;

  // ── State machine ───────────────────────────────────────────
  function showState(id) {
    document.querySelectorAll('.state').forEach(s => s.classList.remove('active'));
    document.getElementById(id)?.classList.add('active');
    window.scrollTo(0, 0);
  }

  function getState() {
    return document.querySelector('.state.active')?.id;
  }

  // ── Thinking stream ─────────────────────────────────────────
  function appendThought(html, type = '') {
    const stream = document.getElementById('thinkingStream');
    if (!stream) return;
    const node = document.createElement('div');
    node.className = 'thought' + (type ? ` thought-${type}` : '');
    node.innerHTML = `<span class="thought-mark">✦</span><span class="thought-text">${html}</span>`;
    stream.appendChild(node);
    stream.scrollTop = stream.scrollHeight;
  }

  function setProgress(pct, label) {
    const fill  = document.getElementById('progressFill');
    const ptext = document.getElementById('progressText');
    if (fill)  fill.style.width = pct + '%';
    if (ptext) ptext.textContent = label;
  }

  // ── Run agent ───────────────────────────────────────────────
  async function run(prompt) {
    if (!prompt.trim()) return;

    _sessionId = 'sess-' + Date.now();
    showState('state2');

    const stream = document.getElementById('thinkingStream');
    if (stream) stream.innerHTML = '';
    setProgress(0, 'starting');

    const useLive = !cfg().DEMO_MODE && cfg().N8N_PLAN_WEBHOOK;

    if (useLive) {
      await _runLive(prompt);
    } else {
      await _runDemo();
    }
  }

  async function _runLive(prompt) {
    const liveStages = [
      'Reading your prompt...',
      'Inferring missing details...',
      'Pulling weather forecast...',
      'Searching for local gems...',
      'Finding events on your dates...',
      'Building day-by-day plan...',
      'Matching outfits to your style...',
      'Almost done...',
    ];

    let stageIdx = 0;
    const ticker = setInterval(() => {
      if (stageIdx >= liveStages.length) return;
      appendThought(liveStages[stageIdx]);
      setProgress(Math.round((stageIdx + 1) / liveStages.length * 85), `stage ${stageIdx + 1} / ${liveStages.length}`);
      stageIdx++;
    }, 2000);

    try {
      const data = await window.miraiAPI.fetchPlan(prompt, _sessionId);
      clearInterval(ticker);
      _currentTrip = data;
      // Normalize events field name
      if (!_currentTrip.events && _currentTrip.events_curated) {
        _currentTrip.events = _currentTrip.events_curated;
      }
      appendThought('Done. Rendering your trip.');
      setProgress(100, 'complete');
      setTimeout(() => _showResult(), 600);
    } catch (err) {
      clearInterval(ticker);
      if (cfg().DEBUG) console.error('[mirAI:agent]', err);
      appendThought(`<span class="thought-error">⚠ ${err.message}</span>`, 'error');
      appendThought('Falling back to demo data.', 'muted');
      _currentTrip = window.DEMO_TRIP;
      setProgress(100, 'demo mode');
      setTimeout(() => _showResult(), 1500);
    }
  }

  async function _runDemo() {
    const cannedThoughts = [
      { t: 'Inferred destination: <em>Tokyo, Japan</em>' },
      { t: 'Inferred dates: <span class="num">6 — 10 May</span> · 5 days' },
      { t: 'Vibe detected: <em>food, culture, urban</em>' },
      { t: 'Budget inferred: <em>mid-tier</em>' },
      { t: 'Pulling weather forecast...' },
      { t: 'Found <span class="num">47</span> places · <span class="num">12</span> events' },
      { t: 'TeamLab Planets closed Tuesdays — <em>swapped to Borderless</em>' },
      { t: 'Building outfit picks matched to weather...' },
      { t: 'Done. Rendering your trip.' },
    ];

    for (let i = 0; i < cannedThoughts.length; i++) {
      appendThought(cannedThoughts[i].t);
      setProgress(Math.round((i + 1) / cannedThoughts.length * 100), `stage ${i + 1} / ${cannedThoughts.length}`);
      await new Promise(r => setTimeout(r, 450 + Math.random() * 200));
    }

    _currentTrip = window.DEMO_TRIP;
    setTimeout(() => _showResult(), 400);
  }

  function _showResult() {
    if (!_currentTrip) return;
    window.miraiRenderer.render(_currentTrip);
    window.miraiOutfits.loadOutfitsAsync(_currentTrip).catch(e => {
      if (cfg().DEBUG) console.warn('[mirAI:agent] outfits load failed:', e.message);
    });
    showState('state3');
  }

  // ── Approval ─────────────────────────────────────────────────
  async function approve() {
    if (!_currentTrip) return;
    const selectedEvents  = window.miraiEvents.getSelectedEvents(_currentTrip);
    const selectedOutfits = window.miraiEvents.getSelectedOutfits(_currentTrip);
    showState('state4');

    if (!cfg().DEMO_MODE && cfg().N8N_APPROVE_WEBHOOK) {
      try {
        await window.miraiAPI.submitApproval(_sessionId, selectedEvents, selectedOutfits);
      } catch (e) {
        if (cfg().DEBUG) console.warn('[mirAI:agent] approve webhook failed:', e.message);
      }
    }
  }

  function restart() {
    _currentTrip = null;
    _sessionId   = null;
    const input  = document.getElementById('promptInput');
    if (input) input.value = '';
    document.getElementById('approvalBar')?.classList.remove('visible');
    showState('state1');
    setTimeout(() => input?.focus(), 100);
  }

  function getCurrentTrip() { return _currentTrip; }

  return { run, approve, restart, showState, getCurrentTrip };
})();
