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
