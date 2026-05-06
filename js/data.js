// ============================================================
// mirAI — Demo / canned data
// Used when DEMO_MODE=true or n8n is unreachable
// ============================================================
window.DEMO_TRIP = {
  destination: "Tokyo",
  dates: "May 6–10, 2026",
  decisions_log: [
    { type: "inferred", text: "Mid-tier budget inferred from \"casual\" phrasing" },
    { type: "inferred", text: "Walking pace selected based on 5-day duration across 3 districts" },
    { type: "swap", text: "TeamLab Planets → TeamLab Borderless (Planets closed Tuesdays)" },
    { type: "swap", text: "Cervejaria Ramiro → Sea Me (Ramiro closed Mondays)" },
    { type: "inferred", text: "Filtered events by your history + food intent" },
  ],
  days: [
    {
      n: 1, date: "Wed · 6 May", vibe: "Arrival & Asakusa",
      weather: { high: 22, low: 14, cond: "Sunny" },
      outfit_brief: "Linen trousers, light layer, comfortable sneakers",
      timeline: [
        { time: "MORNING",   title: "Senso-ji Temple",       detail: "Tokyo's oldest temple. Arrive before 9am to beat crowds.", lat: 35.7148, lng: 139.7967, meta: ["⏱ 2hr", "📍 Asakusa"] },
        { time: "LUNCH",     title: "Daikokuya Tempura",     detail: "Established 1887. Order the tendon set.", lat: 35.712, lng: 139.7956, meta: ["💶 ¥¥", "📍 Asakusa"] },
        { time: "AFTERNOON", title: "Tokyo Skytree",         detail: "360° views from 450m. Book Tembo Deck in advance.", lat: 35.7101, lng: 139.8107, meta: ["⏱ 1.5hr", "📍 Oshiage"] },
        { time: "EVENING",   title: "Dinner at izakaya",     detail: "Yakitori alley behind Yurakucho station.", lat: 35.6752, lng: 139.7631, meta: ["💶 ¥¥", "📍 Yurakucho"] },
      ],
      pins: [{ x: 60, y: 20, n: 1 }, { x: 58, y: 22, n: 2 }, { x: 65, y: 18, n: 3 }, { x: 45, y: 60, n: 4 }],
      outfits: [
        { name: "Linen wide-leg pants", brand: "ARKET", price: "$89", swatch: "linen · cream", image: null, link: "https://arket.com" },
        { name: "Cotton camp shirt", brand: "Uniqlo", price: "$45", swatch: "cotton · white", image: null, link: "https://uniqlo.com" },
        { name: "Comfort travel sneakers", brand: "Nike", price: "$120", swatch: "mesh · grey", image: null, link: "https://nike.com" },
      ],
    },
    {
      n: 2, date: "Thu · 7 May", vibe: "Digital art & Shibuya",
      weather: { high: 25, low: 16, cond: "Partly Cloudy" },
      outfit_brief: "Cropped white shirt, wide-leg trousers, canvas bag",
      timeline: [
        { time: "MORNING",   title: "TeamLab Borderless",    detail: "Immersive digital art. Book at least 2 weeks ahead.", lat: 35.6252, lng: 139.7756, meta: ["⏱ 2.5hr", "📍 Toyosu"], swap: true },
        { time: "LUNCH",     title: "Tsukiji Outer Market",  detail: "Fresh tuna don at Maguro Market stall #14.", lat: 35.6654, lng: 139.7707, meta: ["💶 ¥", "📍 Tsukiji"] },
        { time: "AFTERNOON", title: "Shibuya Crossing",      detail: "Shibuya Sky observation at sunset. ¥2,000 ticket.", lat: 35.6598, lng: 139.7006, meta: ["⏱ 2hr", "📍 Shibuya"] },
        { time: "EVENING",   title: "Dinner in Shinjuku",    detail: "Omoide Yokocho (Memory Lane) — tiny yakitori stalls.", lat: 35.6938, lng: 139.7036, meta: ["💶 ¥¥", "📍 Shinjuku"] },
      ],
      pins: [{ x: 70, y: 75, n: 1 }, { x: 50, y: 68, n: 2 }, { x: 20, y: 55, n: 3 }, { x: 15, y: 45, n: 4 }],
      outfits: [
        { name: "Cropped white shirt", brand: "COS", price: "$68", swatch: "white · crisp", image: null, link: "https://cos.com" },
        { name: "Wide-leg denim trousers", brand: "Everlane", price: "$98", swatch: "denim · indigo", image: null, link: "https://everlane.com" },
        { name: "Canvas shoulder bag", brand: "Madewell", price: "$55", swatch: "canvas · sand", image: null, link: "https://madewell.com" },
      ],
    },
    {
      n: 3, date: "Fri · 8 May", vibe: "Shrines & gardens",
      weather: { high: 23, low: 15, cond: "Clear" },
      outfit_brief: "Midi dress, respectful for shrine, comfortable flats",
      timeline: [
        { time: "MORNING",   title: "Meiji Shrine",          detail: "Forested shrine, tranquil morning atmosphere.", lat: 35.6761, lng: 139.6993, meta: ["⏱ 1.5hr", "📍 Harajuku"] },
        { time: "MIDDAY",    title: "Harajuku & Takeshita",  detail: "Youth fashion, crepes, unique Japanese streetwear.", lat: 35.6702, lng: 139.7026, meta: ["⏱ 2hr", "📍 Harajuku"] },
        { time: "AFTERNOON", title: "Shinjuku Gyoen",        detail: "Vast garden — French, English, and Japanese sections.", lat: 35.6851, lng: 139.7100, meta: ["⏱ 2hr", "📍 Shinjuku"] },
        { time: "EVENING",   title: "Kaiseki dinner",        detail: "Book Kikunoi Akasaka — 5-course kaiseki.", lat: 35.6785, lng: 139.7340, meta: ["💶 ¥¥¥", "📍 Akasaka"] },
      ],
      pins: [{ x: 18, y: 55, n: 1 }, { x: 20, y: 57, n: 2 }, { x: 16, y: 46, n: 3 }, { x: 35, y: 60, n: 4 }],
      outfits: [
        { name: "Midi linen dress", brand: "& Other Stories", price: "$92", swatch: "linen · oatmeal", image: null, link: "https://stories.com" },
        { name: "Strappy sandals", brand: "Birkenstock", price: "$110", swatch: "leather · brown", image: null, link: "https://birkenstock.com" },
        { name: "Light knit layer", brand: "Muji", price: "$48", swatch: "knit · grey", image: null, link: "https://muji.com" },
      ],
    },
    {
      n: 4, date: "Sat · 9 May", vibe: "Local life & markets",
      weather: { high: 27, low: 17, cond: "Sunny" },
      outfit_brief: "Casual layers, market-ready, good walking shoes",
      timeline: [
        { time: "MORNING",   title: "Tsukiji Fish Market",   detail: "Tuna auction viewing (book 2 months ahead). Fresh breakfast.", lat: 35.6654, lng: 139.7707, meta: ["⏱ 2hr", "📍 Tsukiji"] },
        { time: "MIDDAY",    title: "Ueno Park & Museum",    detail: "Tokyo National Museum — largest collection in Japan.", lat: 35.7186, lng: 139.7756, meta: ["⏱ 2hr", "📍 Ueno"] },
        { time: "AFTERNOON", title: "Yanaka old town",       detail: "Pre-war neighbourhood. Yanaka Ginza shopping street.", lat: 35.7284, lng: 139.7682, meta: ["⏱ 2hr", "📍 Yanaka"] },
        { time: "EVENING",   title: "Ameya-Yokocho market",  detail: "Vibrant post-war market. Good street food.", lat: 35.7126, lng: 139.7748, meta: ["💶 ¥", "📍 Ueno"] },
      ],
      pins: [{ x: 50, y: 68, n: 1 }, { x: 35, y: 30, n: 2 }, { x: 38, y: 25, n: 3 }, { x: 36, y: 32, n: 4 }],
      outfits: [
        { name: "Casual layers", brand: "The North Face", price: "$110", swatch: "softshell · olive", image: null, link: "https://thenorthface.com" },
        { name: "Smart travel trousers", brand: "Banana Republic", price: "$75", swatch: "stretch · charcoal", image: null, link: "https://bananarepublic.com" },
        { name: "Everyday loafers", brand: "Cole Haan", price: "$120", swatch: "leather · tan", image: null, link: "https://colehaan.com" },
      ],
    },
    {
      n: 5, date: "Sun · 10 May", vibe: "Final day & departure",
      weather: { high: 24, low: 15, cond: "Clear" },
      outfit_brief: "Travel-comfortable, smart casual for farewell dinner",
      timeline: [
        { time: "MORNING",   title: "Toyosu Market",         detail: "Tsukiji's replacement — fish auction & fresh breakfast.", lat: 35.6417, lng: 139.7870, meta: ["⏱ 2hr", "📍 Toyosu"] },
        { time: "MIDDAY",    title: "Ramen Nagi",            detail: "Legendary limited-edition bowls. Arrive by 11am.", lat: 35.6938, lng: 139.7036, meta: ["💶 ¥", "📍 Shinjuku"] },
        { time: "AFTERNOON", title: "Last souvenir shopping","detail": "Don Quijote Shinjuku — 6 floors of Japanese goods.", lat: 35.6938, lng: 139.7003, meta: ["⏱ 1.5hr", "📍 Shinjuku"] },
        { time: "EVENING",   title: "Omakase farewell",      detail: "Sushi Yoshitake — chef's choice 12-course.", lat: 35.6762, lng: 139.7653, meta: ["💶 ¥¥¥", "📍 Ginza"] },
      ],
      pins: [{ x: 75, y: 72, n: 1 }, { x: 15, y: 45, n: 2 }, { x: 14, y: 44, n: 3 }, { x: 42, y: 68, n: 4 }],
      outfits: [
        { name: "Travel-comfort trousers", brand: "Uniqlo", price: "$49", swatch: "nylon · black", image: null, link: "https://uniqlo.com" },
        { name: "Breathable polo", brand: "Lululemon", price: "$68", swatch: "modal · navy", image: null, link: "https://lululemon.com" },
        { name: "Slip-on sneakers", brand: "Vans", price: "$60", swatch: "canvas · white", image: null, link: "https://vans.com" },
      ],
    },
  ],
  events: [
    { day: "7",  mon: "May", title: "Jazz Night at Blue Note Tokyo",  venue: "Minami-Aoyama · 8:00 PM", price: "¥7,000", source: "Eventbrite", url: "#", registration_type: "buy_tickets" },
    { day: "8",  mon: "May", title: "Shinjuku Gyoen Iris Festival",   venue: "Shinjuku · all day",     price: "Free",   source: "Google Events", url: "#", registration_type: "calendar_only" },
    { day: "6",  mon: "May", title: "Ramen Masters Competition",      venue: "Ikebukuro · 3:00 PM",    price: "¥2,500", source: "Eventbrite", url: "#", registration_type: "auto_register" },
    { day: "9",  mon: "May", title: "Tokyo Street Photography Walk",  venue: "Shibuya · 9:00 AM",      price: "Free",   source: "Meetup", url: "#", registration_type: "calendar_only" },
    { day: "10", mon: "May", title: "Tsukiji Cooking Class",          venue: "Tsukiji · 10:00 AM",     price: "¥8,500", source: "Airbnb Experiences", url: "#", registration_type: "buy_tickets" },
    { day: "7",  mon: "May", title: "TeamLab Late Night Special",     venue: "Toyosu · 9:00 PM",       price: "¥4,000", source: "Eventbrite", url: "#", registration_type: "auto_register" },
  ],
  packing_essentials: ["IC card for subway", "Portable charger", "Cash yen — many spots card-free", "Light rain jacket", "Comfortable walking shoes"],
  local_etiquette: ["Bow slightly when greeting", "No tipping — it's offensive", "Quiet on public transport", "Remove shoes at entrances", "Both hands for business cards"],
};

// Fallback outfit alternatives for demo modal
window.DEMO_OUTFIT_ALTERNATIVES = [
  { name: "Linen Wide-Leg Pants in Sand", brand: "ARKET",    price: 89,  rating: 4.6, reviews: 340,  image: null, link: "https://arket.com" },
  { name: "Tencel Pull-On Trousers, Cream", brand: "Uniqlo", price: 49,  rating: 4.4, reviews: 1280, image: null, link: "https://uniqlo.com" },
  { name: "Linen-Blend Wide Pants",         brand: "H&M",    price: 34,  rating: 4.2, reviews: 890,  image: null, link: "https://hm.com" },
  { name: "Slouchy Linen Pant, Beige",      brand: "Madewell", price: 78, rating: 4.5, reviews: 612,  image: null, link: "https://madewell.com" },
  { name: "Cotton-Linen Trousers, Stone",   brand: "Everlane", price: 88, rating: 4.5, reviews: 245,  image: null, link: "https://everlane.com" },
];
