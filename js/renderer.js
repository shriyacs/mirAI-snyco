// ============================================================
// mirAI — Renderer
// Builds the HTML for the result view (State 3).
// ============================================================
window.miraiRenderer = (() => {
  const maps   = () => window.miraiMaps;
  const events = () => window.miraiEvents;

  function render(tripData) {
    _renderSidebar(tripData);
    _renderMain(tripData);
    // Initialize maps after DOM is painted
    requestAnimationFrame(() => {
      setTimeout(() => maps().initAll(tripData.days), 100);
    });
  }

  function _renderSidebar(tripData) {
    const jump = document.getElementById('dayJump');
    if (!jump) return;
    jump.innerHTML = tripData.days.map(d => `
      <a class="day-link" href="#day-${d.n}">
        <span class="day-num">D${d.n}</span>
        <span class="day-name">${(d.date || '').split('·')[1]?.trim() || d.date}</span>
        <span class="day-temp">${d.weather?.high || '--'}°</span>
      </a>
    `).join('');

    const decisions = document.getElementById('decisionsList');
    if (decisions && tripData.decisions_log) {
      decisions.innerHTML = tripData.decisions_log.map(d => `
        <li class="${d.type === 'swap' ? 'swap' : ''}">
          ${d.type === 'swap' ? '↻' : '✓'} ${d.text}
        </li>
      `).join('');
    }
  }

  function _renderMain(tripData) {
    const main = document.getElementById('mainContent');
    if (!main) return;

    main.innerHTML = tripData.days.map(d => `
      <section class="day-section" id="day-${d.n}">
        <header class="day-header">
          <div class="day-num-large">Day <em>${String(d.n).padStart(2,'0')}</em></div>
          <div class="day-meta">
            <div class="day-date">${d.date || ''}</div>
            <div class="day-vibe">${d.vibe || ''}</div>
          </div>
          <div class="weather-block">
            <div class="weather-temp">${d.weather?.high || '--'}° / <span class="low">${d.weather?.low || '--'}°</span></div>
            <div class="weather-cond">${d.weather?.cond || ''}</div>
          </div>
        </header>

        <div class="day-grid">
          <div class="timeline">
            ${(d.timeline || []).map(t => `
              <div class="timeline-block${t.swap ? ' swapped' : ''}">
                <div class="timeline-time">${t.time || ''}</div>
                <div class="timeline-content">
                  <h3 class="timeline-title">
                    <a href="${maps().gmapsLink(t)}" target="_blank" rel="noopener">${t.title || ''}</a>
                    ${t.swap ? '<span class="swap-flag">↻ swapped</span>' : ''}
                  </h3>
                  <p class="timeline-detail">${t.detail || ''}</p>
                  <div class="timeline-meta">${(t.meta || []).map(m => `<span>${m}</span>`).join('')}</div>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="map-card">
            <div class="map-header">
              <span class="map-title">Day ${d.n} route</span>
              <span class="map-stops">${(d.timeline || []).filter(t => t.lat).length} stops</span>
            </div>
            <div class="map-body" id="map-day-${d.n}"></div>
          </div>
        </div>

        <div class="outfits-section">
          <div class="section-header">
            <span><em>Outfit</em> picks for Day ${d.n}</span>
            <span class="helper">tap to see 5 affordable options</span>
          </div>
          <div class="outfit-grid" data-day="${d.n}">
            <div class="outfit-skeleton"></div>
            <div class="outfit-skeleton"></div>
            <div class="outfit-skeleton"></div>
          </div>
        </div>
      </section>
    `).join('') + _renderEvents(tripData);
  }

  function _renderEvents(tripData) {
    const evList = tripData.events || [];
    if (!evList.length) return '';
    return `
      <section class="events-section">
        <header class="events-header">
          <h2 class="events-title">Events on <em>your dates</em></h2>
          <div class="events-subtitle">Eventbrite · Ticketmaster · Local Listings</div>
        </header>
        <div class="events-grid">
          ${evList.map((e, idx) => `
            <div class="event-card" data-event="${idx}" onclick="miraiEvents.toggleEvent(this)">
              <div class="event-date"><div class="day">${e.day}</div><div class="mon">${e.mon}</div></div>
              <div class="event-info">
                <div class="event-name">${e.title}</div>
                <div class="event-meta"><span>${e.venue}</span><span>·</span><span>${e.price}</span></div>
                <div class="event-source">${events().registrationBadge(e.registration_type)} via ${e.source}</div>
              </div>
              <div class="event-check">✓</div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  return { render };
})();
