// ============================================================
// mirAI — Maps Component
// Renders Leaflet maps per day. Falls back to static placeholder.
// ============================================================
window.miraiMaps = (() => {
  let _leafletReady = null;

  function loadLeaflet() {
    if (_leafletReady) return _leafletReady;
    _leafletReady = new Promise(resolve => {
      if (window.L) return resolve(window.L);
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(css);
      const s = document.createElement('script');
      s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      s.onload = () => resolve(window.L);
      document.head.appendChild(s);
    });
    return _leafletReady;
  }

  function makeIcon(L, n) {
    return L.divIcon({
      className: 'mirai-pin',
      html: `<div class="pin-inner"><span>${n}</span></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 28],
    });
  }

  async function initMap(containerId, stops) {
    if (!stops || stops.length === 0) return;
    const validStops = stops.filter(s => s.lat && s.lng);
    if (validStops.length === 0) return;

    const L = await loadLeaflet();
    const el = document.getElementById(containerId);
    if (!el || el._leaflet_id) return; // already initialized

    const lats = validStops.map(s => s.lat);
    const lngs = validStops.map(s => s.lng);
    const center = [
      (Math.min(...lats) + Math.max(...lats)) / 2,
      (Math.min(...lngs) + Math.max(...lngs)) / 2
    ];

    const map = L.map(el, { zoomControl: true, attributionControl: false }).setView(center, 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);

    const latlngs = [];
    validStops.forEach((s, i) => {
      L.marker([s.lat, s.lng], { icon: makeIcon(L, i + 1) })
        .addTo(map)
        .bindPopup(`<strong>${s.title}</strong><br><small>${s.time}</small>`);
      latlngs.push([s.lat, s.lng]);
    });

    if (latlngs.length > 1) {
      L.polyline(latlngs, { color: '#0F1419', weight: 2, opacity: 0.4, dashArray: '5 5' }).addTo(map);
    }

    map.fitBounds(latlngs, { padding: [30, 30] });
  }

  // Initialize all maps on the current page
  async function initAll(days) {
    for (const day of days) {
      await initMap(`map-day-${day.n}`, day.timeline || []);
    }
  }

  function gmapsLink(stop) {
    if (stop.lat && stop.lng)
      return `https://www.google.com/maps/search/?api=1&query=${stop.lat},${stop.lng}`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stop.title || '')}`;
  }

  return { initMap, initAll, gmapsLink };
})();
