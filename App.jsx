import { useState, useEffect, useCallback } from "react";

// ============================================
// CONSTANTS & DEFAULTS
// ============================================
const CUISINE_LIST = [
  "italian","asian","japanese","chinese","thai","vietnamese","korean",
  "mediterranean","tex_mex","indian","bbq","steakhouse","pizza",
  "seafood","american","french","fusion","mexican","sushi"
];

const DEFAULT_CUISINE_PREFS = [
  { cuisine: "italian", weight: 10, maxPerMonth: null, enabled: true, notes: "Molly loves" },
  { cuisine: "asian", weight: 9, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "japanese", weight: 9, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "chinese", weight: 8, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "thai", weight: 8, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "vietnamese", weight: 7, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "korean", weight: 7, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "mediterranean", weight: 9, maxPerMonth: null, enabled: true, notes: "Molly loves" },
  { cuisine: "tex_mex", weight: 8, maxPerMonth: null, enabled: true, notes: "Molly loves" },
  { cuisine: "indian", weight: 8, maxPerMonth: null, enabled: true, notes: "Molly loves" },
  { cuisine: "bbq", weight: 4, maxPerMonth: 1, enabled: true, notes: "Sparingly" },
  { cuisine: "steakhouse", weight: 5, maxPerMonth: 2, enabled: true, notes: "Bar seating" },
  { cuisine: "pizza", weight: 5, maxPerMonth: 2, enabled: true, notes: "" },
  { cuisine: "seafood", weight: 7, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "american", weight: 5, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "french", weight: 7, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "fusion", weight: 6, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "mexican", weight: 7, maxPerMonth: null, enabled: true, notes: "" },
  { cuisine: "sushi", weight: 8, maxPerMonth: null, enabled: true, notes: "" },
];

const DEFAULT_RESTAURANTS = [
  { id: "piattello", name: "Piattello Italian Kitchen", cuisine: "italian", platform: "opentable", platformId: "piattello-italian-kitchen-fort-worth", tier: 1, neighborhood: "West 7th", barSeating: true, doubleDate: true, notes: "Handmade pasta, great wine list", favorite: true, active: true },
  { id: "gemelle", name: "Gemelle", cuisine: "italian", platform: "resy", platformId: "gemelle-fort-worth", tier: 1, neighborhood: "Near Southside", barSeating: true, doubleDate: true, notes: "Upscale Italian, seasonal menu", favorite: true, active: true },
  { id: "nonna-tata", name: "Nonna Tata", cuisine: "italian", platform: "opentable", platformId: "nonna-tata-fort-worth", tier: 1, neighborhood: "Hospital District", barSeating: false, doubleDate: false, notes: "Tiny BYOB, only 2-tops", favorite: false, active: true },
  { id: "cannon-chinese", name: "Cannon Chinese Kitchen", cuisine: "chinese", platform: "resy", platformId: "cannon-chinese-kitchen-fw", tier: 1, neighborhood: "Cultural District", barSeating: true, doubleDate: true, notes: "Elevated Chinese, great cocktails", favorite: true, active: true },
  { id: "malai-kitchen", name: "Malai Kitchen", cuisine: "thai", platform: "opentable", platformId: "malai-kitchen-fort-worth", tier: 1, neighborhood: "West 7th", barSeating: true, doubleDate: true, notes: "Thai & Vietnamese, lively", favorite: false, active: true },
  { id: "blue-sushi", name: "Blue Sushi Sake Grill", cuisine: "japanese", platform: "opentable", platformId: "blue-sushi-sake-grill-fw", tier: 2, neighborhood: "West 7th", barSeating: true, doubleDate: true, notes: "", favorite: false, active: true },
  { id: "wabi-house", name: "Wabi House", cuisine: "asian", platform: "resy", platformId: "wabi-house-fort-worth", tier: 2, neighborhood: "West 7th", barSeating: true, doubleDate: true, notes: "Ramen & small plates", favorite: false, active: true },
  { id: "ellerbe", name: "Ellerbe Fine Foods", cuisine: "mediterranean", platform: "resy", platformId: "ellerbe-fine-foods-fw", tier: 1, neighborhood: "Magnolia", barSeating: true, doubleDate: true, notes: "Farm-to-table, stunning space", favorite: true, active: true },
  { id: "mesero", name: "Mesero", cuisine: "tex_mex", platform: "opentable", platformId: "mesero-fort-worth", tier: 1, neighborhood: "Clearfork", barSeating: true, doubleDate: true, notes: "Upscale Tex-Mex", favorite: false, active: true },
  { id: "mi-cocina", name: "Mi Cocina", cuisine: "tex_mex", platform: "opentable", platformId: "mi-cocina-fort-worth", tier: 1, neighborhood: "University Park", barSeating: true, doubleDate: true, notes: "", favorite: false, active: true },
  { id: "taco-heads", name: "Taco Heads", cuisine: "tex_mex", platform: "opentable", platformId: "taco-heads-fort-worth", tier: 2, neighborhood: "West 7th", barSeating: true, doubleDate: true, notes: "Great margs", favorite: false, active: true },
  { id: "maharaja", name: "Maharaja", cuisine: "indian", platform: "opentable", platformId: "maharaja-fort-worth", tier: 1, neighborhood: "South FW", barSeating: false, doubleDate: true, notes: "", favorite: false, active: true },
  { id: "clay-pit", name: "Clay Pit", cuisine: "indian", platform: "opentable", platformId: "clay-pit-fort-worth", tier: 2, neighborhood: "West Side", barSeating: true, doubleDate: true, notes: "", favorite: false, active: true },
  { id: "heim", name: "Heim Barbecue", cuisine: "bbq", platform: "opentable", platformId: "heim-barbecue-fw", tier: 1, neighborhood: "River District", barSeating: true, doubleDate: true, notes: "Bacon burnt ends", favorite: false, active: true },
  { id: "bobs-steak", name: "Bob's Steak & Chop House", cuisine: "steakhouse", platform: "opentable", platformId: "bobs-steak-chop-house-fw", tier: 1, neighborhood: "Sundance Square", barSeating: true, doubleDate: true, notes: "Classic FW steakhouse", favorite: false, active: true },
  { id: "grace", name: "Grace", cuisine: "steakhouse", platform: "resy", platformId: "grace-fort-worth", tier: 1, neighborhood: "West 7th", barSeating: true, doubleDate: true, notes: "Modern steakhouse, great bar", favorite: true, active: true },
  { id: "del-friscos", name: "Del Frisco's Double Eagle", cuisine: "steakhouse", platform: "opentable", platformId: "del-friscos-fort-worth", tier: 1, neighborhood: "Sundance Square", barSeating: true, doubleDate: true, notes: "", favorite: false, active: true },
  { id: "cane-rosso", name: "Cane Rosso", cuisine: "pizza", platform: "opentable", platformId: "cane-rosso-fort-worth", tier: 1, neighborhood: "Near Southside", barSeating: true, doubleDate: true, notes: "Neapolitan pizza", favorite: false, active: true },
  { id: "waters", name: "Waters Bonnell's Coastal", cuisine: "seafood", platform: "opentable", platformId: "waters-bonnells-fw", tier: 1, neighborhood: "Sundance Square", barSeating: true, doubleDate: true, notes: "", favorite: false, active: true },
  { id: "saint-emilion", name: "Saint-Emilion", cuisine: "french", platform: "opentable", platformId: "saint-emilion-fw", tier: 1, neighborhood: "Cultural District", barSeating: true, doubleDate: true, notes: "Classic French bistro, one of FW's best", favorite: true, active: true },
  { id: "bonnells", name: "Bonnell's Fine Texas Cuisine", cuisine: "american", platform: "opentable", platformId: "bonnells-fort-worth", tier: 1, neighborhood: "Camp Bowie", barSeating: true, doubleDate: true, notes: "Ranch-to-table, game meats", favorite: false, active: true },
  { id: "bird-cafe", name: "Bird Cafe", cuisine: "american", platform: "opentable", platformId: "bird-cafe-fort-worth", tier: 1, neighborhood: "Sundance Square", barSeating: true, doubleDate: true, notes: "", favorite: false, active: true },
];

const DEFAULT_SETTINGS = {
  bfApiKey: "",
  bfResyWorkflowId: "",
  bfOpentableWorkflowId: "",
  bfCalendarWorkflowId: "",
  ryanEmail: "",
  mollyEmail: "",
  steakhouseBarOnly: true,
  preferredTimes: ["19:30","19:45","20:00","20:15","20:30"],
  doubleDatesPerMonth: 1,
};

// ============================================
// localStorage HELPERS
// ============================================
const DB = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(`db_${key}`);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },
  set(key, val) {
    try { localStorage.setItem(`db_${key}`, JSON.stringify(val)); }
    catch (e) { console.error("Storage error:", e); }
  },
};

// ============================================
// DATE HELPERS
// ============================================
const fmt = (d) => {
  const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`;
};
const fmtShort = (d) => {
  const days = ["Su","Mo","Tu","We","Th","Fr","Sa"];
  return { day: days[d.getDay()], date: d.getDate() };
};
const isWeekend = (d) => [5,6,0].includes(d.getDay());
const toKey = (d) => d.toISOString().split("T")[0];
const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate()+n); return r; };

// ============================================
// RESTAURANT SELECTION ENGINE
// ============================================
function selectRestaurant(restaurants, cuisinePrefs, history, opts = {}) {
  const { isDoubleDt = false, alreadyPicked = [], steakhouseBarOnly = true } = opts;
  const now = Date.now();
  const day30 = 30*86400000, day14 = 14*86400000, day10 = 10*86400000;

  const cuisineMap = {};
  cuisinePrefs.forEach(cp => { cuisineMap[cp.cuisine] = cp; });

  const cuisineCounts = {};
  const lastCuisine = {};
  const lastRestaurant = {};
  history.forEach(b => {
    const bd = new Date(b.date).getTime();
    if (now - bd < day30) cuisineCounts[b.cuisine] = (cuisineCounts[b.cuisine]||0) + 1;
    if (!lastCuisine[b.cuisine] || new Date(b.date) > new Date(lastCuisine[b.cuisine]))
      lastCuisine[b.cuisine] = b.date;
    if (!lastRestaurant[b.restaurant] || new Date(b.date) > new Date(lastRestaurant[b.restaurant]))
      lastRestaurant[b.restaurant] = b.date;
  });

  const candidates = [];
  for (const r of restaurants) {
    if (!r.active) continue;
    const cp = cuisineMap[r.cuisine];
    if (cp && !cp.enabled) continue;
    if (cp && cp.maxPerMonth != null && (cuisineCounts[r.cuisine]||0) >= cp.maxPerMonth) continue;
    if (lastCuisine[r.cuisine] && (now - new Date(lastCuisine[r.cuisine]).getTime()) < day10) continue;

    let score = cp ? cp.weight : 5;
    score += Math.max(0, 4 - r.tier);
    if (r.favorite) score *= 2;

    if (lastRestaurant[r.name]) {
      const since = now - new Date(lastRestaurant[r.name]).getTime();
      if (since < day14) score *= 0.05;
      else if (since < day30) score *= 0.4;
    }

    if (alreadyPicked.includes(r.cuisine)) score *= 0.15;
    if (isDoubleDt && !r.doubleDate) continue;
    if (r.cuisine === "steakhouse" && steakhouseBarOnly && !r.barSeating) score *= 0.1;

    if (score > 0) candidates.push({ r, score });
  }

  if (!candidates.length) return null;
  const total = candidates.reduce((s,c) => s + c.score, 0);
  let rand = Math.random() * total;
  for (const c of candidates) {
    rand -= c.score;
    if (rand <= 0) return c.r;
  }
  return candidates[candidates.length-1].r;
}

// ============================================
// SVG ICONS
// ============================================
const Icon = ({ name, size = 20, color = "currentColor" }) => {
  const d = {
    calendar: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
    utensils: "M3 3v18m4-18v6a4 4 0 004 4h0a4 4 0 004-4V3m4 0v18m-4-8h4",
    sliders: "M12 3v18m-7-4h14M5 11h14M5 7h14",
    clock: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    settings: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.573-1.066z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
    plus: "M12 4v16m8-8H4",
    refresh: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
    check: "M5 13l4 4L19 7",
    x: "M6 18L18 6M6 6l12 12",
    star: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={d[name] || ""} />
    </svg>
  );
};

// ============================================
// MAIN APP
// ============================================
export default function App() {
  const [tab, setTab] = useState("plan");
  const [restaurants, setRestaurants] = useState(() => DB.get("restaurants", DEFAULT_RESTAURANTS));
  const [cuisinePrefs, setCuisinePrefs] = useState(() => DB.get("cuisinePrefs", DEFAULT_CUISINE_PREFS));
  const [history, setHistory] = useState(() => DB.get("history", []));
  const [settings, setSettings] = useState(() => ({ ...DEFAULT_SETTINGS, ...DB.get("settings", {}) }));

  const [availability, setAvailability] = useState({});
  const [plan, setPlan] = useState(null);
  const [bookingStatus, setBookingStatus] = useState(null);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [restFilter, setRestFilter] = useState("all");

  // Persist on change
  const saveRestaurants = useCallback((r) => { setRestaurants(r); DB.set("restaurants", r); }, []);
  const saveCuisinePrefs = useCallback((cp) => { setCuisinePrefs(cp); DB.set("cuisinePrefs", cp); }, []);
  const saveHistory = useCallback((h) => { setHistory(h); DB.set("history", h); }, []);
  const saveSettings = useCallback((s) => { setSettings(s); DB.set("settings", s); }, []);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2200); };

  // ============================================
  // PLAN DINNERS
  // ============================================
  const generatePlan = () => {
    const selectedDates = Object.entries(availability)
      .filter(([,v]) => v)
      .map(([k]) => new Date(k + "T19:30:00"))
      .sort((a,b) => a-b);

    if (!selectedDates.length) { showToast("Mark at least one free evening"); return; }

    const weeknights = selectedDates.filter(d => !isWeekend(d));
    const weekends = selectedDates.filter(d => isWeekend(d));
    const dayPref = {0:2,1:3,2:4,3:3,4:5,5:5,6:2};
    const sortByPref = (arr) => [...arr].sort((a,b) => (dayPref[b.getDay()]||0) - (dayPref[a.getDay()]||0));

    const picks = [];
    const pickedCuisines = [];

    if (weekends.length) {
      const wd = sortByPref(weekends)[0];
      const ddCount = history.filter(h => {
        const d = new Date(h.date);
        return d.getMonth() === wd.getMonth() && h.partySize >= 4;
      }).length;
      const isDD = ddCount < settings.doubleDatesPerMonth;
      const r = selectRestaurant(restaurants, cuisinePrefs, history, {
        isDoubleDt: isDD, alreadyPicked: pickedCuisines, steakhouseBarOnly: settings.steakhouseBarOnly,
      });
      if (r) {
        picks.push({ date: wd, restaurant: r, partySize: isDD ? 4 : 2, isDoubleDt: isDD, isWeekend: true });
        pickedCuisines.push(r.cuisine);
      }
    }

    if (weeknights.length) {
      const wn = sortByPref(weeknights)[0];
      const r = selectRestaurant(restaurants, cuisinePrefs, history, {
        isDoubleDt: false, alreadyPicked: pickedCuisines, steakhouseBarOnly: settings.steakhouseBarOnly,
      });
      if (r) {
        picks.push({ date: wn, restaurant: r, partySize: 2, isDoubleDt: false, isWeekend: false });
      }
    }

    if (!picks.length) { showToast("No eligible restaurants found"); return; }
    setPlan(picks);
  };

  const rerollPick = (idx) => {
    if (!plan) return;
    const pick = plan[idx];
    const otherCuisines = plan.filter((_,i) => i !== idx).map(p => p.restaurant.cuisine);
    const r = selectRestaurant(restaurants, cuisinePrefs, history, {
      isDoubleDt: pick.isDoubleDt, alreadyPicked: otherCuisines, steakhouseBarOnly: settings.steakhouseBarOnly,
    });
    if (r) {
      const newPlan = [...plan];
      newPlan[idx] = { ...pick, restaurant: r };
      setPlan(newPlan);
      showToast(`Swapped to ${r.name}`);
    }
  };

  const triggerBrowserflowBooking = async (pick) => {
    const wfId = pick.restaurant.platform === "resy"
      ? settings.bfResyWorkflowId : settings.bfOpentableWorkflowId;
    if (!wfId || !settings.bfApiKey) return null;

    try {
      const res = await fetch(`https://api.browserflow.app/v1/workflows/${wfId}/runs`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${settings.bfApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: {
            restaurant_name: pick.restaurant.name,
            restaurant_id: pick.restaurant.platformId,
            date: pick.date.toISOString().split("T")[0],
            preferred_times: settings.preferredTimes.join(","),
            party_size: String(pick.partySize),
            prefer_bar_seating: String(pick.restaurant.cuisine === "steakhouse" && pick.restaurant.barSeating),
          }
        }),
      });
      const data = await res.json();
      return data.id || null;
    } catch (e) {
      console.log("Browserflow trigger error:", e.message);
      return null;
    }
  };

  const confirmPlan = async () => {
    if (!plan) return;
    setBookingStatus("booking");

    const newHistory = [...history];
    const hasBf = settings.bfApiKey && (settings.bfResyWorkflowId || settings.bfOpentableWorkflowId);

    for (const pick of plan) {
      let runId = null;
      if (hasBf) {
        runId = await triggerBrowserflowBooking(pick);
      }

      newHistory.push({
        restaurant: pick.restaurant.name,
        restaurantId: pick.restaurant.id,
        cuisine: pick.restaurant.cuisine,
        date: pick.date.toISOString(),
        partySize: pick.partySize,
        platform: pick.restaurant.platform,
        confirmedAt: new Date().toISOString(),
        browserflowRunId: runId,
        status: hasBf ? "booking" : "manual",
      });
    }

    saveHistory(newHistory);
    setBookingStatus("confirmed");
    showToast(
      hasBf
        ? `${plan.length} dinner${plan.length > 1 ? "s" : ""} sent to Browserflow!`
        : `${plan.length} dinner${plan.length > 1 ? "s" : ""} saved — book manually on Resy/OpenTable`
    );

    setTimeout(() => {
      setPlan(null);
      setBookingStatus(null);
      setAvailability({});
    }, 2800);
  };

  // ============================================
  // CALENDAR
  // ============================================
  const calendarDays = [];
  const today = new Date();
  today.setHours(0,0,0,0);
  for (let i = 1; i <= 14; i++) calendarDays.push(addDays(today, i));

  // ============================================
  // RESTAURANT FORM
  // ============================================
  const [formData, setFormData] = useState({
    id: "", name: "", cuisine: "italian", platform: "opentable",
    platformId: "", tier: 1, neighborhood: "", barSeating: false,
    doubleDate: true, notes: "", favorite: false, active: true,
  });

  const openAddModal = () => {
    setFormData({ id: "", name: "", cuisine: "italian", platform: "opentable",
      platformId: "", tier: 1, neighborhood: "", barSeating: false,
      doubleDate: true, notes: "", favorite: false, active: true });
    setModal("add");
  };

  const openEditModal = (r) => { setFormData({ ...r }); setModal("edit"); };

  const handleSaveRestaurant = () => {
    if (!formData.name || !formData.platformId) {
      showToast("Name and Platform ID required"); return;
    }
    const id = formData.id || formData.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
    const entry = { ...formData, id };

    if (modal === "add") {
      if (restaurants.find(r => r.id === id)) { showToast("ID already exists"); return; }
      saveRestaurants([...restaurants, entry]);
    } else {
      saveRestaurants(restaurants.map(r => r.id === entry.id ? entry : r));
    }
    showToast(modal === "add" ? `Added ${entry.name}` : `Updated ${entry.name}`);
    setModal(null);
  };

  const filteredRestaurants = restaurants.filter(r => {
    if (restFilter === "favorites") return r.favorite && r.active;
    if (restFilter === "inactive") return !r.active;
    return true;
  });

  const favCount = restaurants.filter(r => r.favorite && r.active).length;

  // ============================================
  // RENDER
  // ============================================
  return (
    <div style={S.app}>
      <div style={S.statusBar} />

      {/* Header */}
      <header style={S.header}>
        <div style={S.headerTitle}>Dinner Booker</div>
        <div style={S.headerSub}>Fort Worth</div>
      </header>

      {/* Scrollable Content */}
      <div style={S.content}>

        {/* ============ PLAN TAB ============ */}
        {tab === "plan" && (
          <div>
            <div style={S.sectionLabel}>Select Free Evenings</div>
            <p style={S.sectionDesc}>Tap nights you and Molly are free. The booker picks one weeknight + one weekend.</p>

            <div style={S.calGrid}>
              {calendarDays.map(d => {
                const key = toKey(d);
                const s = fmtShort(d);
                const selected = availability[key];
                const wknd = isWeekend(d);
                return (
                  <div
                    key={key}
                    onClick={() => setAvailability(prev => ({...prev, [key]: !prev[key]}))}
                    style={{...S.calDay, ...(selected ? S.calDaySelected : {}), ...(wknd && !selected ? S.calDayWeekend : {})}}
                  >
                    <span style={S.calDayLabel}>{s.day}</span>
                    <span style={S.calDayNum}>{s.date}</span>
                    {selected && <span style={S.calCheck}>✓</span>}
                  </div>
                );
              })}
            </div>

            {!plan && !bookingStatus && (
              <button style={S.primaryBtn} onClick={generatePlan}>Plan Dinners</button>
            )}

            {plan && !bookingStatus && (
              <div>
                <div style={{...S.sectionLabel, marginTop: 4}}>Proposed Plan</div>
                {plan.map((pick, idx) => (
                  <div key={idx} style={S.planCard}>
                    <div style={S.planCardHeader}>
                      <div>
                        <div style={S.planDate}>{fmt(pick.date)}</div>
                        <div style={S.planType}>
                          {pick.isWeekend ? "Weekend" : "Weeknight"}
                          {pick.isDoubleDt ? " · Double Date" : ""}
                          {" · Party of " + pick.partySize}
                        </div>
                      </div>
                      <button style={S.rerollBtn} onClick={() => rerollPick(idx)}>
                        <Icon name="refresh" size={14} /> Shuffle
                      </button>
                    </div>
                    <div style={S.planRestaurant}>
                      <div style={S.planRestName}>
                        {pick.restaurant.name}
                        {pick.restaurant.favorite && <span style={S.starInline}>★</span>}
                      </div>
                      <div style={S.planRestMeta}>
                        {pick.restaurant.cuisine.replace("_"," ")} · {pick.restaurant.neighborhood} · {pick.restaurant.platform}
                      </div>
                      {pick.restaurant.notes && <div style={S.planRestNotes}>{pick.restaurant.notes}</div>}
                    </div>
                  </div>
                ))}
                <div style={{display:"flex", gap:10, marginTop:14}}>
                  <button style={S.primaryBtn} onClick={confirmPlan}>
                    {settings.bfApiKey ? "Confirm & Book" : "Confirm Plan"}
                  </button>
                  <button style={S.secondaryBtn} onClick={() => setPlan(null)}>Cancel</button>
                </div>
                {!settings.bfApiKey && (
                  <p style={{fontSize:11.5,color:"#5a5d72",marginTop:10,lineHeight:1.5}}>
                    Browserflow not configured — plan will be saved to history for manual booking. Set up API keys in Config tab.
                  </p>
                )}
              </div>
            )}

            {bookingStatus === "booking" && (
              <div style={S.statusCard}>
                <div style={S.statusEmoji}>⏳</div>
                <div style={S.statusText}>
                  {settings.bfApiKey ? "Sending to Browserflow..." : "Saving plan..."}
                </div>
              </div>
            )}
            {bookingStatus === "confirmed" && (
              <div style={{...S.statusCard, borderColor:"#4aba7a"}}>
                <div style={S.statusEmoji}>🎉</div>
                <div style={{...S.statusText, color:"#4aba7a"}}>
                  {settings.bfApiKey ? "Dinners sent to Browserflow!" : "Plan saved!"}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============ RESTAURANTS TAB ============ */}
        {tab === "restaurants" && (
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={S.sectionLabel}>Restaurants</div>
              <button style={S.addBtn} onClick={openAddModal}><Icon name="plus" size={14}/> Add</button>
            </div>

            <div style={S.filterBar}>
              {[["all",`All (${restaurants.length})`],["favorites",`★ Favorites (${favCount})`],["inactive","Inactive"]].map(([k,l])=>(
                <button key={k} style={{...S.filterChip,...(restFilter===k?S.filterChipActive:{})}}
                  onClick={()=>setRestFilter(k)}>{l}</button>
              ))}
            </div>

            {filteredRestaurants.map(r => (
              <div key={r.id} style={{...S.restCard,...(r.active?{}:S.restCardInactive)}}>
                <div style={S.restCardTop}>
                  <div style={{flex:1}}>
                    <div style={S.restName}>{r.name}{r.favorite&&<span style={S.starInline}>★</span>}</div>
                    <div style={S.restMeta}>{r.neighborhood}{r.barSeating?" · Bar":""}</div>
                  </div>
                  <div style={S.badgeRow}>
                    <span style={S.cuisineBadge}>{r.cuisine.replace("_"," ")}</span>
                    <span style={S.platformBadge}>{r.platform}</span>
                  </div>
                </div>
                {r.notes && <div style={S.restNotes}>{r.notes}</div>}
                <div style={S.restActions}>
                  <button style={{...S.actionBtn,...(r.favorite?S.actionBtnActive:{})}}
                    onClick={()=>{saveRestaurants(restaurants.map(x=>x.id===r.id?{...x,favorite:!x.favorite}:x));showToast(r.favorite?"Unfavorited":"⭐ Favorited");}}>
                    {r.favorite?"★":"☆"}</button>
                  <button style={S.actionBtn} onClick={()=>openEditModal(r)}>Edit</button>
                  <button style={S.actionBtn} onClick={()=>{saveRestaurants(restaurants.map(x=>x.id===r.id?{...x,active:!x.active}:x));showToast(r.active?"Disabled":"Enabled");}}>
                    {r.active?"Disable":"Enable"}</button>
                  <button style={{...S.actionBtn,color:"#e05555"}} onClick={()=>{if(confirm(`Remove ${r.name}?`)){saveRestaurants(restaurants.filter(x=>x.id!==r.id));showToast("Removed");}}}>
                    Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ============ PREFERENCES TAB ============ */}
        {tab === "prefs" && (
          <div>
            <div style={S.sectionLabel}>Cuisine Preferences</div>
            <p style={S.sectionDesc}>Adjust weights (1–10) to influence how often each cuisine is picked. Set monthly caps for cuisines that should stay occasional.</p>

            <div style={S.settingRow}>
              <span style={S.settingLabel}>Steakhouse: bar seating only</span>
              <div style={{...S.toggle,...(settings.steakhouseBarOnly?S.toggleOn:{})}}
                onClick={()=>saveSettings({...settings,steakhouseBarOnly:!settings.steakhouseBarOnly})}>
                <div style={{...S.toggleKnob,...(settings.steakhouseBarOnly?S.toggleKnobOn:{})}}/>
              </div>
            </div>

            {cuisinePrefs.map((cp,idx) => (
              <div key={cp.cuisine} style={{...S.cuisineRow,...(cp.enabled?{}:{opacity:0.35})}}>
                <div style={S.cuisineRowTop}>
                  <div style={S.cuisineNameRow}>
                    <div style={{...S.toggle,...S.toggleSm,...(cp.enabled?S.toggleOn:{})}}
                      onClick={()=>{const n=cuisinePrefs.map((c,i)=>i===idx?{...c,enabled:!c.enabled}:c);saveCuisinePrefs(n);}}>
                      <div style={{...S.toggleKnob,...S.toggleKnobSm,...(cp.enabled?S.toggleKnobOn:{})}}/>
                    </div>
                    <span style={S.cuisineName}>{cp.cuisine.replace("_"," ")}</span>
                  </div>
                  <span style={S.cuisineWeight}>{cp.weight}</span>
                </div>
                <input type="range" min="1" max="10" value={cp.weight}
                  onChange={e=>{const n=cuisinePrefs.map((c,i)=>i===idx?{...c,weight:parseInt(e.target.value)}:c);saveCuisinePrefs(n);}}/>
                <div style={S.cuisineCapRow}>
                  <span style={S.capLabel}>Monthly cap:</span>
                  <input type="number" min="0" max="30" value={cp.maxPerMonth??""}
                    placeholder="—" style={S.capInput}
                    onChange={e=>{const v=e.target.value?parseInt(e.target.value):null;const n=cuisinePrefs.map((c,i)=>i===idx?{...c,maxPerMonth:v}:c);saveCuisinePrefs(n);}}/>
                  {cp.notes && <span style={S.cuisineNote}>{cp.notes}</span>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ============ HISTORY TAB ============ */}
        {tab === "history" && (
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={S.sectionLabel}>Booking History</div>
              {history.length > 0 && (
                <button style={S.secondaryBtnSm} onClick={()=>{if(confirm("Clear all history? This resets variety tracking.")){saveHistory([]);showToast("History cleared");}}}>Clear</button>
              )}
            </div>
            <p style={S.sectionDesc}>This drives the variety engine — no same cuisine within 10 days, no same restaurant within 2 weeks.</p>

            {history.length === 0 ? (
              <div style={S.emptyState}>No bookings yet. Plan your first dinner!</div>
            ) : (
              [...history].reverse().map((b,i) => (
                <div key={i} style={S.historyRow}>
                  <div style={S.historyDate}>
                    {new Date(b.date).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}
                  </div>
                  <div style={{flex:1}}>
                    <div style={S.historyName}>{b.restaurant}</div>
                    <div style={S.historyMeta}>{b.cuisine.replace("_"," ")} · Party of {b.partySize} · {b.platform}</div>
                  </div>
                  <span style={{...S.statusDot,...(b.status==="manual"?S.statusManual:b.status==="booking"?S.statusPending:S.statusDone)}}/>
                </div>
              ))
            )}
          </div>
        )}

        {/* ============ SETTINGS TAB ============ */}
        {tab === "settings" && (
          <div>
            <div style={S.sectionLabel}>Browserflow Cloud</div>
            <p style={S.sectionDesc}>Connect Browserflow to auto-book on Resy and OpenTable. Without this, the app saves plans for manual booking.</p>

            {[
              ["bfApiKey","API Key","Your Browserflow API key","password"],
              ["bfCalendarWorkflowId","Calendar Scan Workflow","Scrapes Outlook for free/busy","text"],
              ["bfResyWorkflowId","Resy Booking Workflow","Books reservations on Resy","text"],
              ["bfOpentableWorkflowId","OpenTable Booking Workflow","Books on OpenTable","text"],
            ].map(([key,label,ph,type])=>(
              <div key={key} style={S.formGroup}>
                <label style={S.formLabel}>{label}</label>
                <input type={type} value={settings[key]} placeholder={ph} style={S.formInput}
                  onChange={e=>saveSettings({...settings,[key]:e.target.value})}/>
              </div>
            ))}

            <div style={{...S.sectionLabel,marginTop:24}}>Outlook Calendars</div>
            {[["ryanEmail","Ryan's Email","ryan@company.com"],["mollyEmail","Molly's Email","molly@example.com"]].map(([key,label,ph])=>(
              <div key={key} style={S.formGroup}>
                <label style={S.formLabel}>{label}</label>
                <input type="email" value={settings[key]} placeholder={ph} style={S.formInput}
                  onChange={e=>saveSettings({...settings,[key]:e.target.value})}/>
              </div>
            ))}

            <div style={{...S.sectionLabel,marginTop:24}}>Data</div>
            <p style={S.sectionDesc}>All data is stored on this device. Export or reset below.</p>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              <button style={S.secondaryBtnSm} onClick={()=>{
                const data = JSON.stringify({restaurants,cuisinePrefs,history,settings},null,2);
                const blob = new Blob([data],{type:"application/json"});
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href=url; a.download="dinner-booker-backup.json"; a.click();
                URL.revokeObjectURL(url);
                showToast("Backup downloaded");
              }}>Export Backup</button>
              <button style={S.secondaryBtnSm} onClick={()=>{
                const input = document.createElement("input");
                input.type="file"; input.accept=".json";
                input.onchange=e=>{
                  const file=e.target.files[0]; if(!file) return;
                  const reader=new FileReader();
                  reader.onload=ev=>{
                    try{
                      const d=JSON.parse(ev.target.result);
                      if(d.restaurants) saveRestaurants(d.restaurants);
                      if(d.cuisinePrefs) saveCuisinePrefs(d.cuisinePrefs);
                      if(d.history) saveHistory(d.history);
                      if(d.settings) saveSettings({...DEFAULT_SETTINGS,...d.settings});
                      showToast("Backup restored!");
                    }catch{showToast("Invalid backup file");}
                  };
                  reader.readAsText(file);
                };
                input.click();
              }}>Import Backup</button>
              <button style={{...S.secondaryBtnSm,color:"#e05555",borderColor:"rgba(224,85,85,0.25)"}} onClick={()=>{
                if(confirm("Reset everything to defaults? This cannot be undone.")){
                  saveRestaurants(DEFAULT_RESTAURANTS);
                  saveCuisinePrefs(DEFAULT_CUISINE_PREFS);
                  saveHistory([]);
                  saveSettings(DEFAULT_SETTINGS);
                  showToast("Reset to defaults");
                }
              }}>Reset All</button>
            </div>
          </div>
        )}
      </div>

      {/* ============ MODAL ============ */}
      {modal && (
        <div style={S.modalOverlay} onClick={()=>setModal(null)}>
          <div style={S.modal} onClick={e=>e.stopPropagation()}>
            <div style={S.modalTitle}>{modal==="add"?"Add Restaurant":"Edit Restaurant"}</div>

            <div style={S.formGroup}>
              <label style={S.formLabel}>Name *</label>
              <input style={S.formInput} value={formData.name} placeholder="e.g. Piattello"
                onChange={e=>setFormData({...formData,name:e.target.value,
                  id:modal==="add"?e.target.value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""):formData.id})}/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <div style={{...S.formGroup,flex:1}}>
                <label style={S.formLabel}>Cuisine *</label>
                <select style={S.formInput} value={formData.cuisine}
                  onChange={e=>setFormData({...formData,cuisine:e.target.value})}>
                  {CUISINE_LIST.map(c=><option key={c} value={c}>{c.replace("_"," ")}</option>)}
                </select>
              </div>
              <div style={{...S.formGroup,flex:1}}>
                <label style={S.formLabel}>Platform *</label>
                <select style={S.formInput} value={formData.platform}
                  onChange={e=>setFormData({...formData,platform:e.target.value})}>
                  <option value="resy">Resy</option>
                  <option value="opentable">OpenTable</option>
                </select>
              </div>
            </div>
            <div style={S.formGroup}>
              <label style={S.formLabel}>Platform ID / Slug *</label>
              <input style={S.formInput} value={formData.platformId} placeholder="From the restaurant URL"
                onChange={e=>setFormData({...formData,platformId:e.target.value})}/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <div style={{...S.formGroup,flex:1}}>
                <label style={S.formLabel}>Neighborhood</label>
                <input style={S.formInput} value={formData.neighborhood}
                  onChange={e=>setFormData({...formData,neighborhood:e.target.value})}/>
              </div>
              <div style={{...S.formGroup,width:80}}>
                <label style={S.formLabel}>Tier</label>
                <select style={S.formInput} value={formData.tier}
                  onChange={e=>setFormData({...formData,tier:parseInt(e.target.value)})}>
                  <option value={1}>1</option><option value={2}>2</option><option value={3}>3</option>
                </select>
              </div>
            </div>
            <div style={S.formGroup}>
              <label style={S.formLabel}>Notes</label>
              <input style={S.formInput} value={formData.notes}
                onChange={e=>setFormData({...formData,notes:e.target.value})}/>
            </div>
            <div style={{display:"flex",gap:16,flexWrap:"wrap",marginTop:4}}>
              {[["barSeating","Bar seating"],["doubleDate","Good for groups"],["favorite","⭐ Favorite"]].map(([k,l])=>(
                <label key={k} style={S.checkLabel}>
                  <input type="checkbox" checked={formData[k]} style={{accentColor:"#c8954a"}}
                    onChange={e=>setFormData({...formData,[k]:e.target.checked})}/>
                  <span>{l}</span>
                </label>
              ))}
            </div>
            <div style={{display:"flex",gap:10,marginTop:20}}>
              <button style={S.primaryBtn} onClick={handleSaveRestaurant}>{modal==="add"?"Add":"Save"}</button>
              <button style={S.secondaryBtn} onClick={()=>setModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && <div style={S.toast}>{toast}</div>}

      {/* Bottom Nav */}
      <nav style={S.bottomNav} className="bottom-nav-safe">
        {[
          ["plan","Plan","calendar"],
          ["restaurants","Spots","utensils"],
          ["prefs","Tastes","sliders"],
          ["history","History","clock"],
          ["settings","Config","settings"],
        ].map(([key,label,icon])=>(
          <button key={key} style={{...S.navBtn,...(tab===key?S.navBtnActive:{})}} onClick={()=>setTab(key)}>
            <Icon name={icon} size={20} color={tab===key?"#c8954a":"#6b6e80"}/>
            <span style={{...S.navLabel,...(tab===key?S.navLabelActive:{})}}>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

// ============================================
// STYLES
// ============================================
const S = {
  app: {
    background:"#0d0f14",color:"#e4e5ea",height:"100vh",maxWidth:480,margin:"0 auto",
    display:"flex",flexDirection:"column",position:"relative",overflow:"hidden",
  },
  statusBar:{height:"env(safe-area-inset-top, 8px)",flexShrink:0,background:"#0d0f14"},
  header:{
    padding:"12px 20px 14px",borderBottom:"1px solid #1e2030",
    background:"linear-gradient(180deg,#13151d 0%,#0d0f14 100%)",flexShrink:0,
  },
  headerTitle:{fontFamily:"'Playfair Display',Georgia,serif",fontSize:22,fontWeight:700,color:"#c8954a",letterSpacing:-0.5},
  headerSub:{fontSize:11,color:"#5a5d72",fontWeight:500,letterSpacing:2,textTransform:"uppercase",marginTop:1},
  content:{flex:1,padding:"18px 18px 100px",overflowY:"auto",WebkitOverflowScrolling:"touch"},

  sectionLabel:{fontFamily:"'Playfair Display',Georgia,serif",fontSize:17,fontWeight:600,color:"#e4e5ea",marginBottom:6},
  sectionDesc:{fontSize:12.5,color:"#6b6e80",marginBottom:16,lineHeight:1.5},

  calGrid:{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:6,marginBottom:20},
  calDay:{display:"flex",flexDirection:"column",alignItems:"center",padding:"10px 4px",borderRadius:10,border:"1px solid #1e2030",background:"#13151d",cursor:"pointer",transition:"all 0.15s",position:"relative",userSelect:"none"},
  calDaySelected:{background:"rgba(200,149,74,0.12)",borderColor:"#c8954a"},
  calDayWeekend:{background:"#171924"},
  calDayLabel:{fontSize:10,color:"#6b6e80",fontWeight:600,letterSpacing:0.5},
  calDayNum:{fontSize:16,fontWeight:600,marginTop:2,color:"#e4e5ea"},
  calCheck:{fontSize:11,color:"#c8954a",fontWeight:700,marginTop:2},

  primaryBtn:{width:"100%",padding:"14px 20px",background:"linear-gradient(135deg,#c8954a 0%,#a87a3a 100%)",color:"#0d0f14",border:"none",borderRadius:10,fontSize:14,fontWeight:700,fontFamily:"inherit",cursor:"pointer",letterSpacing:0.2},
  secondaryBtn:{padding:"14px 20px",background:"#1a1c28",color:"#8b8fa3",border:"1px solid #2a2d3a",borderRadius:10,fontSize:14,fontWeight:500,fontFamily:"inherit",cursor:"pointer"},
  secondaryBtnSm:{padding:"8px 14px",background:"#1a1c28",color:"#8b8fa3",border:"1px solid #2a2d3a",borderRadius:8,fontSize:12,fontWeight:500,fontFamily:"inherit",cursor:"pointer"},
  addBtn:{display:"flex",alignItems:"center",gap:4,padding:"7px 14px",background:"rgba(200,149,74,0.1)",color:"#c8954a",border:"1px solid rgba(200,149,74,0.25)",borderRadius:8,fontSize:13,fontWeight:600,fontFamily:"inherit",cursor:"pointer"},

  planCard:{background:"#13151d",border:"1px solid #1e2030",borderRadius:12,padding:16,marginBottom:12},
  planCardHeader:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12},
  planDate:{fontSize:14,fontWeight:600,color:"#e4e5ea"},
  planType:{fontSize:11,color:"#6b6e80",marginTop:2,fontWeight:500},
  rerollBtn:{display:"flex",alignItems:"center",gap:4,padding:"5px 10px",background:"#1a1c28",color:"#8b8fa3",border:"1px solid #2a2d3a",borderRadius:6,fontSize:12,fontFamily:"inherit",cursor:"pointer",fontWeight:500},
  planRestaurant:{padding:"12px 14px",background:"rgba(200,149,74,0.06)",borderRadius:8,border:"1px solid rgba(200,149,74,0.12)"},
  planRestName:{fontSize:15,fontWeight:700,color:"#e4e5ea"},
  planRestMeta:{fontSize:12,color:"#6b6e80",marginTop:3,textTransform:"capitalize"},
  planRestNotes:{fontSize:11.5,color:"#5a5d72",fontStyle:"italic",marginTop:6},
  starInline:{color:"#c8954a",marginLeft:5,fontSize:14},

  statusCard:{textAlign:"center",padding:32,background:"#13151d",border:"1px solid #1e2030",borderRadius:12,marginTop:16},
  statusEmoji:{fontSize:36,marginBottom:8},
  statusText:{fontSize:15,fontWeight:600,color:"#e4e5ea"},

  filterBar:{display:"flex",gap:8,marginBottom:14},
  filterChip:{padding:"6px 14px",borderRadius:100,fontSize:12,fontWeight:500,border:"1px solid #2a2d3a",background:"transparent",color:"#6b6e80",fontFamily:"inherit",cursor:"pointer"},
  filterChipActive:{background:"rgba(200,149,74,0.1)",borderColor:"rgba(200,149,74,0.3)",color:"#c8954a"},

  restCard:{background:"#13151d",border:"1px solid #1e2030",borderRadius:12,padding:14,marginBottom:10},
  restCardInactive:{opacity:0.4},
  restCardTop:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8},
  restName:{fontSize:14,fontWeight:600,color:"#e4e5ea"},
  restMeta:{fontSize:11.5,color:"#6b6e80",marginTop:2},
  badgeRow:{display:"flex",gap:4,flexShrink:0},
  cuisineBadge:{padding:"2px 8px",borderRadius:100,fontSize:10,fontWeight:600,background:"rgba(200,149,74,0.1)",color:"#c8954a",textTransform:"capitalize",letterSpacing:0.3},
  platformBadge:{padding:"2px 8px",borderRadius:100,fontSize:10,fontWeight:500,background:"rgba(91,141,239,0.1)",color:"#5b8def"},
  restNotes:{fontSize:11.5,color:"#5a5d72",fontStyle:"italic",marginTop:6},
  restActions:{display:"flex",gap:6,marginTop:10,paddingTop:10,borderTop:"1px solid #1e2030"},
  actionBtn:{padding:"5px 10px",fontSize:11.5,fontWeight:500,fontFamily:"inherit",background:"#1a1c28",color:"#8b8fa3",border:"1px solid #2a2d3a",borderRadius:6,cursor:"pointer"},
  actionBtnActive:{background:"rgba(200,149,74,0.1)",color:"#c8954a",borderColor:"rgba(200,149,74,0.25)"},

  settingRow:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 14px",background:"#13151d",borderRadius:10,border:"1px solid #1e2030",marginBottom:16,fontSize:13},
  settingLabel:{fontWeight:500},
  toggle:{width:40,height:22,borderRadius:22,background:"#2a2d3a",position:"relative",cursor:"pointer",transition:"background 0.2s",flexShrink:0},
  toggleOn:{background:"#c8954a"},
  toggleSm:{width:32,height:18},
  toggleKnob:{position:"absolute",top:2,left:2,width:18,height:18,borderRadius:"50%",background:"#fff",transition:"transform 0.2s"},
  toggleKnobOn:{transform:"translateX(18px)"},
  toggleKnobSm:{width:14,height:14},

  cuisineRow:{padding:"12px 14px",background:"#13151d",borderRadius:10,border:"1px solid #1e2030",marginBottom:8},
  cuisineRowTop:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},
  cuisineNameRow:{display:"flex",alignItems:"center",gap:10},
  cuisineName:{fontSize:13.5,fontWeight:600,textTransform:"capitalize"},
  cuisineWeight:{fontSize:18,fontWeight:700,color:"#c8954a",minWidth:24,textAlign:"right"},
  cuisineCapRow:{display:"flex",alignItems:"center",gap:8,marginTop:6},
  capLabel:{fontSize:11.5,color:"#6b6e80"},
  capInput:{width:50,padding:"3px 6px",background:"#1a1c28",border:"1px solid #2a2d3a",borderRadius:6,color:"#e4e5ea",fontSize:12,fontFamily:"inherit",textAlign:"center"},
  cuisineNote:{fontSize:11,color:"#5a5d72",fontStyle:"italic",marginLeft:"auto"},

  historyRow:{display:"flex",gap:12,alignItems:"center",padding:"12px 0",borderBottom:"1px solid #1a1c28"},
  historyDate:{fontSize:11.5,color:"#6b6e80",fontWeight:600,minWidth:72},
  historyName:{fontSize:13.5,fontWeight:600},
  historyMeta:{fontSize:11.5,color:"#6b6e80",marginTop:1,textTransform:"capitalize"},
  statusDot:{width:8,height:8,borderRadius:"50%",flexShrink:0},
  statusManual:{background:"#5b8def"},
  statusPending:{background:"#c8954a"},
  statusDone:{background:"#4aba7a"},
  emptyState:{padding:40,textAlign:"center",color:"#5a5d72",fontSize:13},

  formGroup:{marginBottom:14},
  formLabel:{display:"block",fontSize:12,fontWeight:500,color:"#6b6e80",marginBottom:5},
  formInput:{width:"100%",padding:"10px 12px",background:"#13151d",border:"1px solid #1e2030",borderRadius:8,color:"#e4e5ea",fontSize:13.5,fontFamily:"inherit",boxSizing:"border-box",outline:"none"},
  checkLabel:{display:"flex",alignItems:"center",gap:6,fontSize:13,cursor:"pointer"},

  modalOverlay:{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",zIndex:100,display:"flex",justifyContent:"center",alignItems:"flex-end"},
  modal:{background:"#13151d",borderRadius:"16px 16px 0 0",padding:"24px 20px 32px",width:"100%",maxWidth:480,maxHeight:"85vh",overflowY:"auto",border:"1px solid #1e2030",borderBottom:"none"},
  modalTitle:{fontFamily:"'Playfair Display',Georgia,serif",fontSize:17,fontWeight:600,marginBottom:18,color:"#e4e5ea"},

  toast:{position:"fixed",bottom:100,left:"50%",transform:"translateX(-50%)",background:"#c8954a",color:"#0d0f14",padding:"10px 20px",borderRadius:8,fontSize:13,fontWeight:600,zIndex:200,whiteSpace:"nowrap"},

  bottomNav:{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,display:"flex",justifyContent:"space-around",padding:"8px 0 8px",background:"#0d0f14",borderTop:"1px solid #1e2030",zIndex:50},
  navBtn:{display:"flex",flexDirection:"column",alignItems:"center",gap:2,background:"none",border:"none",cursor:"pointer",padding:"4px 8px"},
  navBtnActive:{},
  navLabel:{fontSize:10,fontWeight:500,color:"#6b6e80",letterSpacing:0.3},
  navLabelActive:{color:"#c8954a"},
};
