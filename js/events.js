// ============================================================
// mirAI — Events Component
// Handles event card selection and approval tracking.
// ============================================================
window.miraiEvents = (() => {

  function toggleEvent(card) {
    card.classList.toggle('selected');
    updateApproval();
  }

  function updateApproval() {
    const events  = document.querySelectorAll('.event-card.selected').length;
    const outfits = document.querySelectorAll('.outfit-card.selected').length;
    const bar     = document.getElementById('approvalBar');
    const detail  = document.getElementById('approvalDetail');
    if (detail) detail.textContent = `${events} event${events !== 1 ? 's' : ''} · ${outfits} outfit${outfits !== 1 ? 's' : ''} selected`;
    if (bar) bar.classList.toggle('visible', events + outfits > 0);
  }

  function getSelectedEvents(tripData) {
    return [...document.querySelectorAll('.event-card.selected')].map(c => {
      const idx = parseInt(c.dataset.event);
      return tripData.events[idx];
    });
  }

  function getSelectedOutfits(tripData) {
    const selected = [];
    document.querySelectorAll('.outfit-card.selected').forEach(c => {
      const dN = parseInt(c.dataset.day);
      const oI = parseInt(c.dataset.idx);
      const day = tripData.days.find(d => d.n === dN);
      if (day && day.outfits) selected.push({ ...day.outfits[oI], day_n: dN });
    });
    return selected;
  }

  // Badge color per registration type
  function registrationBadge(type) {
    if (type === 'auto_register') return '<span class="event-badge green">Auto-register</span>';
    if (type === 'buy_tickets')   return '<span class="event-badge blue">Buy tickets</span>';
    return '<span class="event-badge grey">Save to calendar</span>';
  }

  return { toggleEvent, updateApproval, getSelectedEvents, getSelectedOutfits, registrationBadge };
})();
