// ============================================================
// mirAI — Outfits Component
// Handles outfit cards, async loading, and drilldown modal.
// ============================================================
window.miraiOutfits = (() => {
  const cfg = () => window.MIRAI_CONFIG;
  let _modalContext = { dayN: null, outfitIdx: null, picked: null };
  let _alternatives = [];
  let _tripData = null;

  // ── Async outfit loading ─────────────────────────────────────
  // Called after itinerary renders. Loads outfits per day in background.
  async function loadOutfitsAsync(tripData) {
    _tripData = tripData;
    for (const day of tripData.days) {
      try {
        await loadOutfitsForDay(day);
      } catch (e) {
        if (cfg().DEBUG) console.warn('[mirAI:outfits] Day', day.n, 'failed:', e.message);
      }
    }
  }

  async function loadOutfitsForDay(day) {
    const grid = document.querySelector(`.outfit-grid[data-day="${day.n}"]`);
    if (!grid) return;

    // Show skeleton
    grid.innerHTML = `
      <div class="outfit-skeleton"></div>
      <div class="outfit-skeleton"></div>
      <div class="outfit-skeleton"></div>
    `;

    // If day already has outfits from n8n, render them
    if (day.outfits && day.outfits.length > 0) {
      renderOutfitCards(grid, day.outfits, day.n);
      return;
    }

    // Otherwise generate placeholder outfits from outfit_brief
    const placeholders = generatePlaceholders(day.outfit_brief || 'travel outfit', day.n);
    day.outfits = placeholders;
    renderOutfitCards(grid, placeholders, day.n);
  }

  function generatePlaceholders(brief, dayN) {
    const swatches = ['linen · cream', 'cotton · white', 'leather · tan', 'wool · sage', 'canvas · stone'];
    const brands   = ['ARKET', 'COS', 'Everlane', 'Mango', 'Uniqlo'];
    const prices   = ['$45', '$65', '$89', '$55', '$78'];
    const items    = brief.split(',').map(s => s.trim()).slice(0, 3);

    return items.map((name, i) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      brand: brands[i % brands.length],
      price: prices[i % prices.length],
      swatch: swatches[i % swatches.length],
      image: null,
      link: null,
    }));
  }
    
  function buildLocalAlternatives(outfit, day) {
    const brands = ['COS', 'ARKET', 'Everlane', 'Mango', 'Uniqlo'];

    return [1,2,3,4,5].map((n, i) => ({
        name: `${outfit.name} — option ${n}`,
        brand: brands[i % brands.length],
        rating: (4.2 + Math.random() * 0.7),
        reviews: 200 + Math.floor(Math.random() * 4000),
        price: 35 + Math.floor(Math.random() * 90),
        image: outfit.image || null,
        link: outfit.link || null
      }));
    }

  function renderOutfitCards(grid, outfits, dayN) {
    grid.innerHTML = outfits.map((o, idx) => `
      <div class="outfit-card" data-day="${dayN}" data-idx="${idx}" onclick="miraiOutfits.openModal(${dayN}, ${idx})">
        <div class="outfit-img">${o.swatch || 'tap to shop'}</div>
        <div class="outfit-name">${o.name}</div>
        <div class="outfit-meta">
          <span>${o.brand}</span>
          <span class="outfit-price">${o.price}</span>
        </div>
        <div class="outfit-cta">5 options →</div>
      </div>
    `).join('');
  }
    
  // ── Modal ────────────────────────────────────────────────────
    async function openModal(dayN, outfitIdx) {
      if (!_tripData) return;

      const day = _tripData.days.find(d => d.n === dayN);
      if (!day) return;

      const outfit = (day.outfits || [])[outfitIdx];
      if (!outfit) return;

      _modalContext = { dayN, outfitIdx, picked: null };
      _alternatives = [];

      document.getElementById('modalEyebrow').textContent = `Day ${dayN} · Outfit`;
      document.getElementById('modalTitle').innerHTML = `Choose your <em>${outfit.name.toLowerCase()}</em>`;
      document.getElementById('modalConfirm').disabled = true;

      const list = document.getElementById('alternativesList');
      const status = document.getElementById('modalStatus');

      status.innerHTML = '<span class="pulse-dot"></span><span>Finding affordable options with high ratings...</span>';
      list.innerHTML = [1,2,3,4,5].map(() => '<div class="alt-skel"></div>').join('');

      document.getElementById('clothesModal').classList.add('visible');

      try {
        await new Promise(r => setTimeout(r, 300));

        let alts = outfit.alternatives;

        if (!alts || !alts.length) {
          alts = buildLocalAlternatives(outfit, day);
        }

        _alternatives = alts;

        status.innerHTML = `<span class="pulse-dot"></span><span>${alts.length} options · sorted by value</span>`;

        list.innerHTML = alts.map((a, i) => `
          <div class="alt-item" data-idx="${i}" onclick="miraiOutfits.pickAlt(${i})">
            <div class="alt-thumb" ${a.image ? `style="background-image:url(${a.image})"` : ''}>${a.image ? '' : 'img'}</div>
            <div class="alt-info">
              <div class="alt-name">${a.name}</div>
              <div class="alt-brand">${a.brand}</div>
              <div class="alt-meta">
                <span class="alt-rating">★ ${Number(a.rating).toFixed(1)}</span>
                <span>${Number(a.reviews).toLocaleString()} reviews</span>
              </div>
            </div>
            <div class="alt-side">
              <div class="alt-price">$${a.price}</div>
              <div class="alt-pick">tap to pick</div>
            </div>
          </div>
        `).join('');

      } catch (e) {
        console.error('[mirAI:outfits modal]', e);
        status.innerHTML = `<span style="color:#E8806E">⚠ Couldn't load options</span>`;
        list.innerHTML = '';
      }
    }

  function pickAlt(idx) {
    document.querySelectorAll('.alt-item').forEach(el => el.classList.remove('picked'));
    document.querySelector(`.alt-item[data-idx="${idx}"]`)?.classList.add('picked');
    _modalContext.picked = idx;
    document.getElementById('modalConfirm').disabled = false;
  }

  function confirmAlt() {
    const { dayN, outfitIdx, picked } = _modalContext;
    if (picked === null || !_tripData) return;

    const day = _tripData.days.find(d => d.n === dayN);
    const alt = _alternatives[picked];
    if (!day || !alt) return;

    day.outfits[outfitIdx] = {
      ...day.outfits[outfitIdx],
      name: alt.name, brand: alt.brand, price: '$' + alt.price, _picked: true,
    };

    closeModal();

    const card = document.querySelector(`.outfit-card[data-day="${dayN}"][data-idx="${outfitIdx}"]`);
    if (card) {
      card.classList.add('selected');
      card.querySelector('.outfit-name').textContent = alt.name;
      card.querySelector('.outfit-meta span').textContent = alt.brand;
      card.querySelector('.outfit-price').textContent = '$' + alt.price;
      window.miraiEvents?.updateApproval();
    }
  }

  function closeModal() {
    document.getElementById('clothesModal').classList.remove('visible');
  }

  return { loadOutfitsAsync, openModal, pickAlt, confirmAlt, closeModal };
})();
