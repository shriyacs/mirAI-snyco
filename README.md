# mirAI - Autonomous Travel Agent

Type your dream trip. mirAI plans everything for you and books everything on approval.

---

## Folder structure

```
mirai/
├── index.html          
├── css/
│   └── main.css        
├── js/
│   ├── config.js       
│   ├── data.js        
│   ├── api.js          
│   ├── maps.js         
│   ├── events.js       
│   ├── outfits.js      
│   ├── renderer.js     
│   └── agent.js        
└── assets/             
```

---

git init
git remote add origin https://github.com/YOUR_USERNAME/mirai.git

# Every deploy
git add .
git commit -m "update"
git push origin main
```

---

## Step 4 — Host on Netlify (free, instant)

**Option A — Drag and drop (fastest):**
1. Go to `netlify.com/drop`
2. Drag the entire `mirai/` folder onto the page
3. Get a live URL in 30 seconds

**Option B — Connect GitHub (auto-deploys):**
1. Go to `netlify.com` → Add new site → Import from Git
2. Connect your GitHub repo
3. Build command: leave blank
4. Publish directory: `.` (or `mirai/` if it's a subfolder)
5. Deploy — every `git push` auto-deploys

Your site will be live at something like `https://mirai-travel.netlify.app`.
You can set a custom domain in Netlify settings.

---

## Step 5 — Make n8n always-on

In n8n Cloud:
1. Open your workflow
2. Top-right → click **Published** (green dot)
3. That's it — the webhook is always listening

Production URLs (never use `-test` URLs in production):
- Plan: `https://mirai-snyco.app.n8n.cloud/webhook/mirai-plan`
- Approve: `https://mirai-snyco.app.n8n.cloud/webhook/mirai-approve`

---

## Architecture

```
User types prompt (index.html)
    ↓
agent.js sends to n8n (via api.js)
    ↓
n8n: Claude intent → research → Claude itinerary → outfits
    ↓
agent.js receives plan JSON
    ↓
renderer.js builds the HTML (State 3)
    ↓
maps.js loads Leaflet maps per day (async)
outfits.js loads outfit cards per day (async)
    ↓
User selects events + outfits → Approve
    ↓
api.js sends to n8n approve webhook
    ↓
n8n: Eventbrite register + outfit order + calendar + DB log
    ↓
State 4 confirmation screen
```

---

## Adding features

| Feature | File to edit |
|---|---|
| Change webhook URLs | `js/config.js` |
| Change demo trip data | `js/data.js` |
| Change map style | `js/maps.js` |
| Change outfit modal | `js/outfits.js` |
| Add a new state | `index.html` + `js/agent.js` |
| Change colors/fonts | `css/main.css` (edit `:root` variables) |
