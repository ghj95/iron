// ===== Study streak + badges =====
// Library sessions (start/end photo), one combined weekly streak (3 gym + 3 library days),
// semesters with reading week, badges, zip backup. Builds on the functions in the script above.
(() => {
  const STUDY_KEY = 'iron_vault_study';
  const SEM_KEY = 'iron_vault_semesters';
  const BADGE_KEY = 'iron_vault_badges';
  const LAUNCH_KEY = 'iron_vault_combined_launch';
  const BACKED_KEY = 'iron_vault_photos_backed';
  const PLACE_KEY = 'iron_vault_study_place';
  const PLACES = { ETS: 'ÉTS', MIL: 'MIL' };
  const TARGET = 3;
  const HOUR = 3600000;
  const BADGE_MIN_MS = HOUR;      // badges marked (1h)
  const LONG_HAUL_MS = 4 * HOUR;
  const PHOTO_MAX_AGE_MS = 5 * 60000;
  const ICONS = {
    "sunrise": "<path d=\"M3 17h1m16 0h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7m-9.7 5.7a4 4 0 0 1 8 0\" /> <path d=\"M3 21l18 0\" /> <path d=\"M12 9v-6l3 3m-6 0l3 -3\" />",
    "arrows-exchange": "<path d=\"M7 10h14l-4 -4\" /> <path d=\"M17 14h-14l4 4\" />",
    "ball-basketball": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" /> <path d=\"M5.65 5.65l12.7 12.7\" /> <path d=\"M5.65 18.35l12.7 -12.7\" /> <path d=\"M12 3a9 9 0 0 0 9 9\" /> <path d=\"M3 12a9 9 0 0 1 9 9\" />",
    "chevrons-up": "<path d=\"M7 11l5 -5l5 5\" /> <path d=\"M7 17l5 -5l5 5\" />",
    "beach": "<path d=\"M17.553 16.75a7.5 7.5 0 0 0 -10.606 0\" /> <path d=\"M18 3.804a6 6 0 0 0 -8.196 2.196l10.392 6a6 6 0 0 0 -2.196 -8.196\" /> <path d=\"M16.732 10c1.658 -2.87 2.225 -5.644 1.268 -6.196c-.957 -.552 -3.075 1.326 -4.732 4.196\" /> <path d=\"M15 9l-3 5.196\" /> <path d=\"M3 19.25a2.4 2.4 0 0 1 1 -.25a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 1 .25\" />",
    "bell-ringing": "<path d=\"M10 5a2 2 0 0 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6\" /> <path d=\"M9 17v1a3 3 0 0 0 6 0v-1\" /> <path d=\"M21 6.727a11.05 11.05 0 0 0 -2.794 -3.727\" /> <path d=\"M3 6.727a11.05 11.05 0 0 1 2.792 -3.727\" />",
    "sword": "<path d=\"M20 4v5l-9 7l-4 4l-3 -3l4 -4l7 -9l5 0\" /> <path d=\"M6.5 11.5l6 6\" />",
    "barcode": "<path d=\"M4 7v-1a2 2 0 0 1 2 -2h2\" /> <path d=\"M4 17v1a2 2 0 0 0 2 2h2\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v1\" /> <path d=\"M16 20h2a2 2 0 0 0 2 -2v-1\" /> <path d=\"M14 9v6\" /> <path d=\"M17 9v6\" /> <path d=\"M11 9h-1v6h1v-6\" /> <path d=\"M7 9v6\" />",
    "map-pin": "<path d=\"M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" /> <path d=\"M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0\" />",
    "calendar-plus": "<path d=\"M12.5 21h-6.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v5\" /> <path d=\"M16 3v4\" /> <path d=\"M8 3v4\" /> <path d=\"M4 11h16\" /> <path d=\"M16 19h6\" /> <path d=\"M19 16v6\" />",
    "calendar-week": "<path d=\"M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12\" /> <path d=\"M16 3v4\" /> <path d=\"M8 3v4\" /> <path d=\"M4 11h16\" /> <path d=\"M7 14h.013\" /> <path d=\"M10.01 14h.005\" /> <path d=\"M13.01 14h.005\" /> <path d=\"M16.015 14h.005\" /> <path d=\"M13.015 17h.005\" /> <path d=\"M7.01 17h.005\" /> <path d=\"M10.01 17h.005\" />",
    "flag": "<path d=\"M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9\" /> <path d=\"M5 21v-7\" />",
    "award": "<path d=\"M6 9a6 6 0 1 0 12 0a6 6 0 1 0 -12 0\" /> <path d=\"M12 15l3.4 5.89l1.598 -3.233l3.598 .232l-3.4 -5.889\" /> <path d=\"M6.802 12l-3.4 5.89l3.598 -.233l1.598 3.232l3.4 -5.889\" />",
    "clock-check": "<path d=\"M20.942 13.021a9 9 0 1 0 -9.407 7.967\" /> <path d=\"M12 7v5l3 3\" /> <path d=\"M15 19l2 2l4 -4\" />",
    "run": "<path d=\"M11.007 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M4 17l5 1l.75 -1.5\" /> <path d=\"M15 21v-4l-4 -3l1 -6\" /> <path d=\"M7 12v-3l5 -1l3 3l3 1\" />",
    "coffee": "<path d=\"M3 14c.83 .642 2.077 1.017 3.5 1c1.423 .017 2.67 -.358 3.5 -1c.83 -.642 2.077 -1.017 3.5 -1c1.423 -.017 2.67 .358 3.5 1\" /> <path d=\"M8 3a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2\" /> <path d=\"M12 3a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2\" /> <path d=\"M3 10h14v5a6 6 0 0 1 -6 6h-2a6 6 0 0 1 -6 -6v-5\" /> <path d=\"M16.746 16.726a3 3 0 1 0 .252 -5.555\" />",
    "books": "<path d=\"M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14\" /> <path d=\"M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14\" /> <path d=\"M5 8h4\" /> <path d=\"M9 16h4\" /> <path d=\"M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041\" /> <path d=\"M14 9l4 -1\" /> <path d=\"M16 16l3.923 -.98\" />",
    "feather": "<path d=\"M4 20l10 -10m0 -5v5h5m-9 -1v5h5m-9 -1v5h5m-5 -5l4 -4l4 -4\" /> <path d=\"M19 10c.638 -.636 1 -1.515 1 -2.486a3.515 3.515 0 0 0 -3.517 -3.514c-.97 0 -1.847 .367 -2.483 1m-3 13l4 -4l4 -4\" />",
    "flame": "<path d=\"M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235\" />",
    "book-2": "<path d=\"M19 4v16h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12\" /> <path d=\"M19 16h-12a2 2 0 0 0 -2 2\" /> <path d=\"M9 8h6\" />",
    "masks-theater": "<path d=\"M13.192 9h6.616a2 2 0 0 1 1.992 2.183l-.567 6.182a4 4 0 0 1 -3.983 3.635h-1.5a4 4 0 0 1 -3.983 -3.635l-.567 -6.182a2 2 0 0 1 1.992 -2.183\" /> <path d=\"M15 13h.01\" /> <path d=\"M18 13h.01\" /> <path d=\"M15 16.5c1 .667 2 .667 3 0\" /> <path d=\"M8.632 15.982a4.037 4.037 0 0 1 -.382 .018h-1.5a4 4 0 0 1 -3.983 -3.635l-.567 -6.182a2 2 0 0 1 1.992 -2.183h6.616a2 2 0 0 1 2 2\" /> <path d=\"M6 8h.01\" /> <path d=\"M9 8h.01\" /> <path d=\"M6 12c.764 -.51 1.528 -.63 2.291 -.36\" />",
    "sun": "<path d=\"M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" /> <path d=\"M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7\" />",
    "hourglass": "<path d=\"M6.5 7h11\" /> <path d=\"M6.5 17h11\" /> <path d=\"M6 20v-2a6 6 0 1 1 12 0v2a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1\" /> <path d=\"M6 4v2a6 6 0 1 0 12 0v-2a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1\" />",
    "clock": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" /> <path d=\"M12 7v5l3 3\" />",
    "hand-grab": "<path d=\"M8 11v-3.5a1.5 1.5 0 0 1 3 0v2.5\" /> <path d=\"M11 9.5v-3a1.5 1.5 0 0 1 3 0v3.5\" /> <path d=\"M14 7.5a1.5 1.5 0 0 1 3 0v2.5\" /> <path d=\"M17 9.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47\" />",
    "barbell": "<path d=\"M2 12h1\" /> <path d=\"M6 8h-2a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2\" /> <path d=\"M6 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1\" /> <path d=\"M9 12h6\" /> <path d=\"M15 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1\" /> <path d=\"M18 8h2a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-2\" /> <path d=\"M22 12h-1\" />",
    "school": "<path d=\"M22 9l-10 -4l-10 4l10 4l10 -4v6\" /> <path d=\"M6 10.6v5.4a6 3 0 0 0 12 0v-5.4\" />",
    "camera": "<path d=\"M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2\" /> <path d=\"M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" />",
    "lock": "<path d=\"M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6\" /> <path d=\"M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0\" /> <path d=\"M8 11v-4a4 4 0 1 1 8 0v4\" />",
    "download": "<path d=\"M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2\" /> <path d=\"M7 11l5 5l5 -5\" /> <path d=\"M12 4l0 12\" />",
    "share":"<path d=\"M3 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /> <path d=\"M15 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /> <path d=\"M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0\" /> <path d=\"M8.7 10.7l6.6 -3.4\" /> <path d=\"M8.7 13.3l6.6 3.4\" />"
  };

  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null || v === undefined ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { showNotification('Storage full: back up and clear old photos.'); } };
  const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
  const fmtDur = (ms) => { const m = Math.max(0, Math.round(ms / 60000)); return `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`; };
  const fmtClock = (t) => { const d = new Date(t); return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const hourOf = (t) => new Date(t).getHours();
  const dayIdx = (key) => (new Date(key + 'T00:00:00').getDay() + 6) % 7; // Mon = 0

  let study = load(STUDY_KEY, []); if (!Array.isArray(study)) study = [];
  let semesters = load(SEM_KEY, []); if (!Array.isArray(semesters)) semesters = [];
  let badgeStore = load(BADGE_KEY, null) || { earned: {}, maxStreak: 0 };
  if (!badgeStore.earned) badgeStore.earned = {};
  let backedUp = new Set(load(BACKED_KEY, []));
  let studyPlace = localStorage.getItem(PLACE_KEY) || 'ETS';

  // Combined streak starts at 0: the first Monday on or after the day this version first runs
  let launchWeek = localStorage.getItem(LAUNCH_KEY);
  if (!launchWeek) {
    const t = getTodayString();
    launchWeek = dayIdx(t) === 0 ? t : addDaysKey(weekStartKey(t), 7);
    try { localStorage.setItem(LAUNCH_KEY, launchWeek); } catch (e) {}
  }

  const saveStudy = () => save(STUDY_KEY, study);
  const saveSemesters = () => save(SEM_KEY, semesters);
  const saveBadges = () => save(BADGE_KEY, badgeStore);
  const saveBacked = () => save(BACKED_KEY, Array.from(backedUp));

  // ---------- Photo storage (IndexedDB) ----------
  const idb = (() => {
    let p = null;
    function open() {
      if (p) return p;
      p = new Promise((res, rej) => {
        if (!('indexedDB' in window)) { rej(new Error('no indexedDB')); return; }
        const r = indexedDB.open('iron_photos', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('photos', { keyPath: 'id' });
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
      p.catch(() => { p = null; });
      return p;
    }
    function tx(mode, fn) {
      return open().then(db => new Promise((res, rej) => {
        const t = db.transaction('photos', mode);
        const req = fn(t.objectStore('photos'));
        let out;
        if (req) req.onsuccess = () => { out = req.result; };
        t.oncomplete = () => res(out);
        t.onerror = () => rej(t.error);
        t.onabort = () => rej(t.error);
      }));
    }
    return {
      put: (o) => tx('readwrite', s => s.put(o)),
      get: (id) => tx('readonly', s => s.get(id)),
      keys: () => tx('readonly', s => s.getAllKeys())
    };
  })();

  const thumbUrls = new Map();
  async function photoUrl(id, full = false) {
    const key = (full ? 'f:' : 't:') + id;
    if (thumbUrls.has(key)) return thumbUrls.get(key);
    const rec = await idb.get(id).catch(() => null);
    if (!rec) return '';
    const url = URL.createObjectURL(full ? rec.blob : (rec.thumb || rec.blob));
    thumbUrls.set(key, url);
    return url;
  }
  // <img data-photo="id" data-full="1"> placeholders are filled after each render
  function fillPhotos(root) {
    (root || document).querySelectorAll('img[data-photo]:not([src])').forEach(img => {
      photoUrl(img.dataset.photo, img.dataset.full === '1').then(u => { if (u) img.src = u; else img.classList.add('st-missing'); });
    });
  }

  function loadImage(blob) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => res({ img, url });
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('decode')); };
      img.src = url;
    });
  }
  function toJpeg(img, maxEdge, q) {
    const w0 = img.naturalWidth || img.width, h0 = img.naturalHeight || img.height;
    const s = Math.min(1, maxEdge / Math.max(w0, h0));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w0 * s));
    c.height = Math.max(1, Math.round(h0 * s));
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return new Promise(res => c.toBlob(b => res(b), 'image/jpeg', q));
  }
  async function processPhoto(blob) {
    const { img, url } = await loadImage(blob);
    try {
      const full = await toJpeg(img, 1280, 0.7);
      const thumb = await toJpeg(img, 256, 0.7);
      if (!full || !thumb) throw new Error('encode');
      return { full, thumb };
    } finally { URL.revokeObjectURL(url); }
  }

  // ---------- Sessions ----------
  const isValid = (s) => !!(s.end && !s.void);
  const getOpenSession = () => study.find(s => !s.end && !s.void && s.date === getTodayString());
  // An open session from an earlier day never got its end photo by 23:59: void
  function sweepVoid() {
    const t = getTodayString();
    let changed = false;
    study.forEach(s => { if (!s.end && !s.void && s.date < t) { s.void = true; changed = true; } });
    if (changed) saveStudy();
  }

  const camInput = document.createElement('input');
  camInput.type = 'file';
  camInput.accept = 'image/*';
  camInput.setAttribute('capture', 'environment');
  camInput.style.display = 'none';
  document.body.appendChild(camInput);
  let camMode = null;
  let photoBusy = false;

  window.studyCheckIn = () => { if (photoBusy) return; camMode = 'start'; camInput.value = ''; camInput.click(); };
  window.studyCheckOut = () => { if (photoBusy) return; camMode = 'end'; camInput.value = ''; camInput.click(); };
  window.studySetPlace = (p) => {
    if (!PLACES[p]) return;
    studyPlace = p;
    try { localStorage.setItem(PLACE_KEY, p); } catch (e) {}
    Haptics.tick();
    renderStudyCard();
  };

  camInput.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    const mode = camMode;
    camMode = null;
    if (!file || !mode) return;
    const now = Date.now();
    if (file.lastModified && now - file.lastModified > PHOTO_MAX_AGE_MS) { showNotification('Old photo: take a new one.'); return; }
    photoBusy = true;
    renderStudyCard();
    try {
      let ph;
      try { ph = await processPhoto(file); } catch (err) { showNotification('Photo could not be read.'); return; }
      const today = getTodayString();
      if (mode === 'start') {
        if (getOpenSession()) { showNotification('Session already open.'); return; }
        const id = generateUUID();
        const pid = 'p_' + id + '_s';
        try { await idb.put({ id: pid, blob: ph.full, thumb: ph.thumb, date: today }); }
        catch (err) { showNotification('Photo could not be saved.'); return; }
        study.push({ id, date: today, place: studyPlace, start: now, end: null, void: false });
        saveStudy();
        Haptics.tick();
      } else {
        const s = getOpenSession();
        if (!s) { showNotification('No open session.'); return; }
        const pid = 'p_' + s.id + '_e';
        try { await idb.put({ id: pid, blob: ph.full, thumb: ph.thumb, date: s.date }); }
        catch (err) { showNotification('Photo could not be saved.'); return; }
        s.end = now;
        saveStudy();
        Haptics.double();
      }
    } finally {
      photoBusy = false;
    }
    invalidate();
    render();
    checkCelebrations();
  });

  // ---------- Semesters ----------
  const semName = (s) => {
    const d = new Date(s.start + 'T00:00:00');
    const m = d.getMonth();
    return (m <= 3 ? 'W' : m <= 7 ? 'S' : 'F') + String(d.getFullYear()).slice(2);
  };
  const inBreak = (s, key) => !!(s.breakStart && s.breakEnd && key >= s.breakStart && key <= s.breakEnd);
  // A week belongs to a semester by its Wednesday; reading week and weeks outside every semester are breaks
  function semesterOfWeek(wk) {
    const mid = addDaysKey(wk, 2);
    return semesters.find(s => mid >= s.start && mid <= s.end) || null;
  }
  function isSchoolWeek(wk) {
    const s = semesterOfWeek(wk);
    return !!s && !inBreak(s, addDaysKey(wk, 2));
  }
  const semesterLocked = (s) => getTodayString() >= s.start;

  // ---------- Index (rebuilt on each render or data change) ----------
  let ixCache = null;
  function invalidate() { ixCache = null; }
  function getIx() {
    if (ixCache) return ixCache;
    const gymDays = new Set(records.filter(r => r.actualReps !== null && r.actualReps > 0).map(r => r.date));
    const libDays = new Map();
    study.filter(isValid).forEach(s => {
      if (!libDays.has(s.date)) libDays.set(s.date, []);
      libDays.get(s.date).push(s);
    });
    const rowsByWeek = new Map();
    records.forEach(r => {
      const w = weekStartKey(r.date);
      if (!rowsByWeek.has(w)) rowsByWeek.set(w, []);
      rowsByWeek.get(w).push(r);
    });
    ixCache = { gymDays, libDays, rowsByWeek };
    return ixCache;
  }

  function weekInfo(wk, ix) {
    const days = [0, 1, 2, 3, 4, 5, 6].map(i => addDaysKey(wk, i));
    const g = days.filter(d => ix.gymDays.has(d)).length;
    const l = days.filter(d => ix.libDays.has(d)).length;
    const school = isSchoolWeek(wk);
    // Break week: nothing required; 3+ gym days still add +1
    const complete = school ? (g >= TARGET && l >= TARGET) : g >= TARGET;
    return { wk, days, g, l, school, complete };
  }

  function computeStreak(ix) {
    const cur = weekStartKey(getTodayString());
    let streak = 0, max = 0;
    for (let w = launchWeek; w < cur; w = addDaysKey(w, 7)) {
      const wi = weekInfo(w, ix);
      if (wi.complete) streak++;
      else if (wi.school) streak = 0;     // break week short of 3 gym days: holds
      max = Math.max(max, streak);
    }
    const ci = weekInfo(cur, ix);
    const total = streak + (ci.complete && cur >= launchWeek ? 1 : 0);
    return { streak: total, cur: ci, max: Math.max(max, total) };
  }

  // Weeks (Monday keys) that hit the combined target, since launch
  function combinedCompleteWeeks() {
    const ix = getIx();
    const cur = weekStartKey(getTodayString());
    const out = [];
    for (let w = launchWeek; w <= cur; w = addDaysKey(w, 7)) if (weekInfo(w, ix).complete) out.push(w);
    return out;
  }

  // ---------- Badges ----------
  const WEEKLY = [
    { id: 'first_light', name: 'First Light', icon: 'sunrise', def: 'library check-in before 8:00', hour: true },
    { id: 'double_shift', name: 'Double Shift', icon: 'arrows-exchange', def: 'gym + library, same day', hour: true },
    { id: 'triple_double', name: 'Triple-Double', icon: 'ball-basketball', def: '3 Double Shifts in a week', hour: true },
    { id: 'above_beyond', name: 'Above and Beyond', icon: 'chevrons-up', def: '5 library days in a week' },
    { id: 'long_weekend', name: 'Long Weekend', icon: 'beach', def: 'both 3/3 by Thursday' },
    { id: 'set_tone', name: 'Set the Tone', icon: 'bell-ringing', def: 'Monday check-in before 10:00' },
    { id: 'steel_silver', name: 'Steel and Silver', icon: 'sword', def: 'PR + library, same day' },
    { id: 'silent_assassin', name: 'Silent Assassin', icon: 'barcode', def: 'every target hit + 3/3 library' },
    { id: 'change_scenery', name: 'Change of Scenery', icon: 'map-pin', def: 'both libraries, same week' },
    { id: 'overtime', name: 'Overtime', icon: 'calendar-plus', def: 'library on Saturday or Sunday' },
    { id: 'no_days_off', name: 'No Days Off', icon: 'calendar-week', def: 'gym or library every day' }
  ];
  const SEMESTER = [
    { id: 'out_the_gate', name: 'Out the Gate', icon: 'flag', def: 'week 1 complete' },
    { id: 'honor_roll', name: 'Honor Roll', icon: 'award', def: 'streak never breaks all semester' },
    { id: 'clockwork', name: 'Clockwork', icon: 'clock-check', def: 'both targets by Friday, every week' },
    { id: 'down_stretch', name: 'Down the Stretch', icon: 'run', def: '4+ library days, last 2 weeks' },
    { id: 'off_clock', name: 'Off the Clock', icon: 'coffee', def: 'library during reading week' },
    { id: 'regular', name: 'Regular', icon: 'books', def: '40 library days in a semester' },
    { id: 'full_sync', name: 'Full Sync', icon: 'feather', def: 'every weekly badge in a semester' }
  ];
  const DEGREE = [
    { id: 'iron_will', name: 'Iron Will', icon: 'flame', unit: 'week streak', tiers: [10, 25, 50], value: () => badgeStore.maxStreak || 0 },
    { id: 'fixture', name: 'Fixture', icon: 'book-2', unit: 'library days', tiers: [100, 250, 400], value: (ix) => ix.libDays.size },
    { id: 'double_life', name: 'Double Life', icon: 'masks-theater', unit: 'Double Shifts', tiers: [25, 100, 200], value: (ix) => doubleShiftDays(ix).length },
    { id: 'dawn_patrol', name: 'Dawn Patrol', icon: 'sun', unit: 'First Lights', tiers: [10, 50, 100], value: (ix) => firstLightDays(ix).length },
    { id: 'long_haul', name: 'Long Haul', icon: 'hourglass', unit: 'sessions of 4h+', tiers: [5, 20, 50], value: () => study.filter(s => isValid(s) && s.end - s.start >= LONG_HAUL_MS).length },
    { id: 'time_served', name: 'Time Served', icon: 'clock', unit: 'study hours', tiers: [250, 750, 1500], value: () => Math.floor(study.filter(isValid).reduce((a, s) => a + (s.end - s.start), 0) / HOUR) },
    { id: 'calluses', name: 'Calluses', icon: 'hand-grab', unit: 'workouts', tiers: [150, 400, 750], value: (ix) => Array.from(ix.gymDays).filter(d => d >= launchWeek && d <= getTodayString()).length },
    { id: 'heavyweight', name: 'Heavyweight', icon: 'barbell', unit: 'Big 3 goals reached', tiers: [1, 2, 3], value: () => heavyweightCount() },
    { id: 'dean_list', name: "Dean's List", icon: 'school', unit: 'Honor Rolls', tiers: [1, 3, 6], value: () => (badgeStore.earned.honor_roll || []).length, def: 'Honor Roll in 1 / 3 / every semester' }
  ];
  const FORGED = { id: 'forged', name: 'Forged', unit: 'degree badges' };
  const BADGE_BY_ID = {};
  WEEKLY.forEach(b => { BADGE_BY_ID[b.id] = { ...b, kind: 'weekly' }; });
  SEMESTER.forEach(b => { BADGE_BY_ID[b.id] = { ...b, kind: 'semester' }; });
  DEGREE.forEach(b => { BADGE_BY_ID[b.id] = { ...b, kind: 'degree' }; });
  BADGE_BY_ID.forged = { ...FORGED, kind: 'forged' };
  const TIER_NAMES = ['bronze', 'silver', 'gold'];

  const longSession = (s) => s.end - s.start >= BADGE_MIN_MS;
  const doubleShiftDays = (ix) => Array.from(ix.libDays.keys()).filter(d => ix.gymDays.has(d) && ix.libDays.get(d).some(longSession));
  const firstLightDays = (ix) => Array.from(ix.libDays.keys()).filter(d => ix.libDays.get(d).some(s => longSession(s) && hourOf(s.start) < 8));
  function heavyweightCount() {
    try {
      return BIG_3.filter(ex => {
        const goals = lift1rmGoals[ex] || [];
        if (!goals.length) return false;
        const cur = getCurrentLevel(getHeavySessions(ex));
        return cur !== null && goals.some(g => cur >= g);
      }).length;
    } catch (e) { return 0; }
  }
  const earnedList = (id) => badgeStore.earned[id] || [];
  const degreeTier = (id) => earnedList(id).reduce((m, o) => Math.max(m, o.tier || 0), 0);

  function weekBadges(wk, ix, prDates) {
    const wi = weekInfo(wk, ix);
    const d = wi.days;
    const res = [];
    const sess = d.flatMap(k => ix.libDays.get(k) || []);
    if (sess.some(s => longSession(s) && hourOf(s.start) < 8)) res.push('first_light');
    const ds = d.filter(k => ix.gymDays.has(k) && (ix.libDays.get(k) || []).some(longSession)).length;
    if (ds >= 1) res.push('double_shift');
    if (ds >= 3) res.push('triple_double');
    if (wi.l >= 5) res.push('above_beyond');
    const toThu = d.slice(0, 4);
    if (toThu.filter(k => ix.gymDays.has(k)).length >= TARGET && toThu.filter(k => ix.libDays.has(k)).length >= TARGET) res.push('long_weekend');
    if ((ix.libDays.get(d[0]) || []).some(s => hourOf(s.start) < 10)) res.push('set_tone');
    if (d.some(k => prDates.has(k) && ix.libDays.has(k))) res.push('steel_silver');
    const rows = ix.rowsByWeek.get(wk) || [];
    if (rows.length && rows.every(r => r.actualReps !== null && r.actualReps >= r.targetReps) && wi.l >= TARGET) res.push('silent_assassin');
    if (new Set(sess.map(s => s.place)).size >= 2) res.push('change_scenery');
    if (ix.libDays.has(d[5]) || ix.libDays.has(d[6])) res.push('overtime');
    if (d.every(k => ix.gymDays.has(k) || ix.libDays.has(k))) res.push('no_days_off');
    return res;
  }

  function semesterWeeks(s) {
    const out = [];
    for (let w = weekStartKey(s.start); w <= s.end; w = addDaysKey(w, 7)) {
      const mid = addDaysKey(w, 2);
      if (mid >= s.start && mid <= s.end && !inBreak(s, mid)) out.push(w);
    }
    return out;
  }

  function semesterBadges(s, ix) {
    const weeks = semesterWeeks(s);
    if (!weeks.length || weeks[0] < launchWeek) return [];   // only semesters that start after launch
    const res = [];
    const infos = weeks.map(w => weekInfo(w, ix));
    if (infos[0].complete) res.push('out_the_gate');
    if (infos.every(i => i.complete)) res.push('honor_roll');
    const byFri = (i) => i.days.slice(0, 5).filter(k => ix.gymDays.has(k)).length >= TARGET && i.days.slice(0, 5).filter(k => ix.libDays.has(k)).length >= TARGET;
    if (infos.every(byFri)) res.push('clockwork');
    if (infos.length >= 2 && infos.slice(-2).every(i => i.l >= 4)) res.push('down_stretch');
    if (s.breakStart && Array.from(ix.libDays.keys()).some(k => inBreak(s, k))) res.push('off_clock');
    if (Array.from(ix.libDays.keys()).filter(k => k >= s.start && k <= s.end).length >= 40) res.push('regular');
    const lastWeek = weekStartKey(s.end);
    const inSem = (o) => o.k >= weekStartKey(s.start) && o.k <= lastWeek;
    if (WEEKLY.every(b => earnedList(b.id).some(inSem))) res.push('full_sync');
    return res;
  }

  function degreeValue(b, ix) { try { return b.value(ix); } catch (e) { return 0; } }
  function deanMet(i, v) {
    if (i < 2) return v >= DEGREE.find(b => b.id === 'dean_list').tiers[i];
    // gold: Honor Roll in every semester that has ended since launch (6 or more)
    const t = getTodayString();
    const ended = semesters.filter(s => s.end < t && (semesterWeeks(s)[0] || '') >= launchWeek).length;
    return v >= 6 && v >= ended;
  }

  // Unlocks are kept forever: new occurrences are added, nothing is removed
  function evaluateBadges() {
    const ix = getIx();
    computePRSetIds();
    const prDates = new Set(records.filter(r => prSetIds.has(r.id)).map(r => r.date));
    const { max } = computeStreak(ix);
    let dirty = false;
    if (max > (badgeStore.maxStreak || 0)) { badgeStore.maxStreak = max; dirty = true; }
    const fresh = [];
    const today = getTodayString();
    const add = (id, k, extra = {}) => {
      const list = badgeStore.earned[id] || (badgeStore.earned[id] = []);
      if (list.some(o => o.k === k)) return;
      const o = { k, d: today, ...extra };
      list.push(o);
      fresh.push({ id, ...o, count: list.length });
      dirty = true;
    };
    const cur = weekStartKey(today);
    for (let w = launchWeek; w <= cur; w = addDaysKey(w, 7)) weekBadges(w, ix, prDates).forEach(id => add(id, w));
    semesters.forEach(s => semesterBadges(s, ix).forEach(id => add(id, s.id, { sem: semName(s) })));
    DEGREE.forEach(b => {
      const v = degreeValue(b, ix);
      b.tiers.forEach((t, i) => {
        const met = b.id === 'dean_list' ? deanMet(i, v) : v >= t;
        if (met) add(b.id, 't' + (i + 1), { tier: i + 1 });
      });
    });
    const ft = Math.min(...DEGREE.map(b => degreeTier(b.id)));
    for (let i = 1; i <= ft; i++) add('forged', 't' + i, { tier: i });
    if (dirty) saveBadges();
    return fresh;
  }

  // ---------- Badge tiles ----------
  function tileHtml(id, opts = {}) {
    const b = BADGE_BY_ID[id];
    const size = opts.lg ? ' st-lg' : '';
    if (b.kind === 'forged') {
      const t = opts.tier !== undefined ? opts.tier : degreeTier('forged');
      return `<div class="st-tile st-forged${size} ${t ? 'st-t' + t : 'st-locked'}"><span class="st-fe">Fe</span></div>`;
    }
    if (b.kind === 'degree') {
      const t = opts.tier !== undefined ? opts.tier : degreeTier(id);
      return `<div class="st-tile${size} ${t ? 'st-t' + t : 'st-locked'}">${icon(b.icon)}</div>`;
    }
    const n = earnedList(id).length;
    const tag = b.kind === 'semester' && n ? `<span class="st-tag">${escapeHTML(opts.sem || earnedList(id)[n - 1].sem || '')}</span>` : '';
    return `<div class="st-tile${size} ${b.kind === 'semester' ? 'st-sem' : ''} ${n || opts.force ? '' : 'st-locked'}">${icon(b.icon)}${tag}</div>`;
  }

  // ---------- Header badge, warning line ----------
  window.getStreak = function () {
    const { streak, cur } = computeStreak(getIx());
    return { streak, thisWeekCount: cur.g, weekDone: cur.complete };
  };

  window.updateWeeklyBadge = function () {
    const badge = document.getElementById('weekly-set-badge');
    if (!badge) return;
    invalidate();
    const { streak, cur } = computeStreak(getIx());
    const flameCls = streak > 0 ? (cur.complete ? 'st-c-green' : 'st-c-amber') : 'st-c-dim';
    const cnt = (v) => `${Math.min(v, 9)}/${TARGET}`;
    badge.title = `Streak: ${streak} week${streak === 1 ? '' : 's'} · gym ${cur.g}/${TARGET}` + (cur.school ? ` · library ${cur.l}/${TARGET}` : ' · break week') + ' · tap for last week recap';
    badge.classList.add('cursor-pointer', 'touch-btn');
    badge.innerHTML = `<span class="st-hdr">
        <svg class="st-flame ${flameCls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${FLAME_PATH}"/></svg>
        <span class="${streak > 0 ? 'st-c-hi' : 'st-c-mute'}">${streak}</span><span class="st-c-faint">·</span>
        <span class="${cur.g >= TARGET ? 'st-c-green' : 'st-c-mid'}">G ${cnt(cur.g)}</span>
        ${cur.school ? `<span class="${cur.l >= TARGET ? 'st-c-green' : 'st-c-mid'}">S ${cnt(cur.l)}</span>` : '<span class="st-c-mute">break</span>'}
      </span>`;
    renderWarning(cur);
  };

  function renderWarning(cur) {
    const el = document.getElementById('study-warn');
    if (!el) return;
    const today = getTodayString();
    const left = 7 - dayIdx(today);                         // days left incl. today
    const parts = [];
    const check = (label, done, countedToday, required) => {
      if (!required) return;
      const need = TARGET - done;
      if (need <= 0) return;
      if (need >= left - (countedToday ? 1 : 0)) parts.push(`${label} ${need}`);
    };
    const ix = getIx();
    check('G', cur.g, ix.gymDays.has(today), true);
    check('S', cur.l, ix.libDays.has(today), cur.school);
    if (parts.length && cur.wk >= launchWeek) {
      el.textContent = `${parts.join(' · ')} · ${left}d left`;
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  }

  // ---------- Log tab: library card ----------
  function renderStudyCard() {
    const el = document.getElementById('study-card');
    if (!el) return;
    const open = getOpenSession();
    const today = getTodayString();
    const todays = study.filter(s => isValid(s) && s.date === today);
    if (open) {
      el.innerHTML = `
        <div class="st-card st-row">
          <img class="st-thumb" data-photo="p_${open.id}_s" alt="">
          <div class="st-grow">
            <div class="st-lbl">LIBRARY · ${PLACES[open.place] || open.place}</div>
            <div class="st-big" data-elapsed="${open.start}">${fmtDur(Date.now() - open.start)}</div>
            <div class="st-sub">in ${fmtClock(open.start)}</div>
          </div>
          <button onclick="studyCheckOut()" class="st-btn st-btn-pri" ${photoBusy ? 'disabled' : ''}>${icon('camera', 'st-ic')}Check out</button>
        </div>`;
    } else {
      const done = todays.length ? `<span class="st-c-green">${fmtDur(todays.reduce((a, s) => a + s.end - s.start, 0))}</span>` : '';
      el.innerHTML = `
        <div class="st-card">
          <div class="st-row st-between">
            <span class="st-lbl">LIBRARY TODAY</span>${done ? `<span class="st-sub">${done}</span>` : ''}
          </div>
          <div class="st-row st-between">
            <div class="st-seg">${Object.keys(PLACES).map(p => `<button onclick="studySetPlace('${p}')" class="${p === studyPlace ? 'on' : ''}">${PLACES[p]}</button>`).join('')}</div>
            <button onclick="studyCheckIn()" class="st-btn st-btn-pri" ${photoBusy ? 'disabled' : ''}>${icon('camera', 'st-ic')}${photoBusy ? 'Saving' : 'Check in'}</button>
          </div>
        </div>`;
    }
    fillPhotos(el);
  }

  // ---------- Stats: sub-views ----------
  let statsSub = 'gym';
  let badgeSub = 'collect';
  let albumSem = null;
  let openBadge = null;
  window.studySetStatsSub = (v) => { statsSub = v; Haptics.tick(); render(); };
  window.studySetBadgeSub = (v) => { badgeSub = v; openBadge = null; renderBadges(); };
  window.studyToggleBadge = (id) => { openBadge = openBadge === id ? null : id; renderBadges(); };
  window.studySetAlbumSem = (v) => { albumSem = v; renderAlbum(); };

  function currentSemester() {
    const t = getTodayString();
    return semesters.find(s => t >= s.start && t <= s.end) || null;
  }

  function renderStudyStats() {
    const el = document.getElementById('stats-study');
    if (!el) return;
    const ix = getIx();
    const sem = currentSemester();
    const valid = study.filter(isValid);
    const inTerm = sem ? valid.filter(s => s.date >= sem.start && s.date <= sem.end) : valid;
    const termMs = inTerm.reduce((a, s) => a + s.end - s.start, 0);
    const wk = weekStartKey(getTodayString());
    const weekMs = valid.filter(s => s.date >= wk && s.date <= addDaysKey(wk, 6)).reduce((a, s) => a + s.end - s.start, 0);
    const arr = inTerm.length ? inTerm.reduce((a, s) => { const d = new Date(s.start); return a + d.getHours() * 60 + d.getMinutes(); }, 0) / inTerm.length : null;
    const arrTxt = arr === null ? '—' : `${Math.floor(arr / 60)}:${String(Math.round(arr % 60)).padStart(2, '0')}`;
    const ets = new Set(inTerm.filter(s => s.place === 'ETS').map(s => s.date)).size;
    const mil = new Set(inTerm.filter(s => s.place === 'MIL').map(s => s.date)).size;
    const { max } = computeStreak(ix);
    const best = Math.max(max, badgeStore.maxStreak || 0);
    const metric = (l, v, sub = '') => `<div class="st-card"><div class="st-lbl">${l}</div><div class="st-big">${v}</div>${sub ? `<div class="st-sub">${sub}</div>` : ''}</div>`;

    // Heatmap: last 12 weeks, a column per week
    const weeks = [];
    for (let i = 11; i >= 0; i--) weeks.push(addDaysKey(wk, -7 * i));
    const today = getTodayString();
    let cells = '';
    for (let d = 0; d < 7; d++) {
      weeks.forEach(w => {
        const k = addDaysKey(w, d);
        const cls = k > today ? 'st-hm-future' : ix.libDays.has(k) ? 'st-hm-on' : !isSchoolWeek(w) ? 'st-hm-break' : '';
        cells += `<div class="st-hm ${cls}" title="${k}"></div>`;
      });
    }
    el.innerHTML = `
      <div class="st-grid4">
        ${metric(sem ? `TERM ${semName(sem)}` : 'ALL TIME', fmtDur(termMs).replace(/h00$/, 'h'), `${new Set(inTerm.map(s => s.date)).size} library days`)}
        ${metric('THIS WEEK', fmtDur(weekMs))}
        ${metric('AVG ARRIVAL', arrTxt)}
        ${metric('BEST STREAK', `${best} wk`)}
      </div>
      <div class="st-card">
        <div class="st-row st-between"><span class="st-lbl">LAST 12 WEEKS</span><span class="st-sub">ÉTS ${ets} · MIL ${mil}</span></div>
        <div class="st-heat">${cells}</div>
        <div class="st-row st-gap st-sub"><span><i class="st-key st-hm-on"></i>library day</span><span><i class="st-key st-hm-break"></i>break week</span></div>
      </div>`;
  }

  function renderAlbum() {
    const el = document.getElementById('stats-album');
    if (!el) return;
    const sems = semesters.slice().sort((a, b) => (a.start < b.start ? 1 : -1));
    if (albumSem && !sems.some(s => s.id === albumSem)) albumSem = null;
    if (albumSem === null && sems.length) albumSem = (currentSemester() || sems[0]).id;
    const sem = sems.find(s => s.id === albumSem) || null;
    const sessions = study.filter(s => isValid(s) && (!sem || (s.date >= sem.start && s.date <= sem.end))).sort((a, b) => a.start - b.start);
    const pick = sems.length
      ? `<div class="st-seg">${sems.map(s => `<button onclick="studySetAlbumSem('${s.id}')" class="${s.id === albumSem ? 'on' : ''}">${semName(s)}</button>`).join('')}</div>`
      : '<span class="st-sub">all sessions</span>';
    const first = sessions[0], last = sessions[sessions.length - 1];
    const compare = sessions.length >= 2 ? `
      <div class="st-card">
        <div class="st-lbl">FIRST VS LAST</div>
        <div class="st-pair">
          <div><img class="st-photo" data-photo="p_${first.id}_s" data-full="1" alt=""><div class="st-sub">${first.date.slice(5)} · ${PLACES[first.place]}</div></div>
          <div><img class="st-photo" data-photo="p_${last.id}_s" data-full="1" alt=""><div class="st-sub">${last.date.slice(5)} · ${PLACES[last.place]}</div></div>
        </div>
      </div>` : '';
    el.innerHTML = `
      <div class="st-row st-between">${pick}<span class="st-sub">${sessions.length} sessions</span></div>
      ${compare}
      <div class="st-album">${sessions.slice().reverse().map(s => `<button onclick="studyOpenSession('${s.id}')" class="st-album-cell"><img data-photo="p_${s.id}_s" alt=""></button>`).join('') || '<div class="st-sub st-empty">No sessions yet.</div>'}</div>
      ${sessions.length ? `<div><button onclick="studyExport('semester')" class="st-btn st-btn-pri">${icon('download', 'st-ic')}${pending && pending.kind === 'semester' ? 'Save zip' : 'Export ' + (sem ? semName(sem) : 'all')}</button></div>` : ''}`;
    fillPhotos(el);
  }

  // Session viewer (start + end photo), in its own overlay
  window.studyOpenSession = (id) => {
    const s = study.find(x => x.id === id);
    if (!s) return;
    let v = document.getElementById('study-viewer');
    if (!v) {
      v = document.createElement('div');
      v.id = 'study-viewer';
      v.className = 'st-viewer';
      v.onclick = () => { v.style.display = 'none'; v.innerHTML = ''; };
      document.body.appendChild(v);
    }
    v.innerHTML = `<div class="st-viewer-in">
        <div class="st-lbl">${s.date} · ${PLACES[s.place] || s.place} · ${fmtClock(s.start)}–${fmtClock(s.end)} · ${fmtDur(s.end - s.start)}</div>
        <img class="st-photo" data-photo="p_${s.id}_s" data-full="1" alt="">
        <img class="st-photo" data-photo="p_${s.id}_e" data-full="1" alt="">
        <div class="st-sub">tap to close</div>
      </div>`;
    v.style.display = 'flex';
    fillPhotos(v);
  };

  function badgeRow(b) {
    const list = earnedList(b.id);
    const n = list.length;
    const open = openBadge === b.id;
    const hist = open && n ? `<div class="st-hist">${list.slice().reverse().map(o => `<span>${o.d}${o.sem ? ' · ' + escapeHTML(o.sem) : ''}</span>`).join('')}</div>` : '';
    return `<button class="st-brow ${n ? '' : 'st-dim'}" onclick="studyToggleBadge('${b.id}')">
        ${tileHtml(b.id)}
        <div class="st-grow">
          <div class="st-bname">${escapeHTML(b.name)}${b.hour ? icon('clock', 'st-hr') : ''}</div>
          <div class="st-sub">${escapeHTML(b.def)}</div>
          ${hist}
        </div>
        <span class="st-count ${n ? '' : 'st-c-faint'}">×${n}</span>
      </button>`;
  }

  function chaseRow(b, ix) {
    const v = degreeValue(b, ix);
    const k = degreeTier(b.id);
    const next = b.tiers[Math.min(k, 2)];
    const prev = k ? b.tiers[k - 1] : 0;
    const pct = k >= 3 ? 100 : Math.max(0, Math.min(100, Math.round(((v - prev) / Math.max(1, next - prev)) * 100)));
    const pips = [1, 2, 3].map(i => `<i class="st-pip ${i <= k ? 'st-pip-' + i : ''}"></i>`).join('');
    return `<div class="st-brow st-static">
        ${tileHtml(b.id)}
        <div class="st-grow">
          <div class="st-row st-between"><span class="st-bname">${escapeHTML(b.name)}</span><span class="st-pips">${pips}</span></div>
          <div class="st-sub">${k >= 3 ? `${v} ${b.unit} · done` : `${v} / ${next} ${b.unit}`}</div>
          <div class="st-bar"><div class="st-bar-in st-bar-${Math.min(k + 1, 3)}" style="width:${pct}%"></div></div>
        </div>
      </div>`;
  }

  function renderBadges() {
    const el = document.getElementById('stats-badges');
    if (!el) return;
    const ix = getIx();
    const collectTotal = WEEKLY.length + SEMESTER.length;
    const collected = [...WEEKLY, ...SEMESTER].filter(b => earnedList(b.id).length).length;
    const tiersDone = DEGREE.reduce((a, b) => a + degreeTier(b.id), 0) + degreeTier('forged');
    const sw = `<div class="st-row st-between">
        <div class="st-seg"><button onclick="studySetBadgeSub('collect')" class="${badgeSub === 'collect' ? 'on' : ''}">Collect</button><button onclick="studySetBadgeSub('chase')" class="${badgeSub === 'chase' ? 'on' : ''}">Chase</button></div>
        <span class="st-sub">${badgeSub === 'collect' ? `${collected}/${collectTotal}` : `${tiersDone}/${(DEGREE.length + 1) * 3} tiers`}</span>
      </div>`;
    if (badgeSub === 'collect') {
      el.innerHTML = `${sw}
        <div class="st-card st-list"><div class="st-lbl">WEEKLY</div>${WEEKLY.map(badgeRow).join('')}</div>
        <div class="st-card st-list"><div class="st-lbl">SEMESTER</div>${SEMESTER.map(badgeRow).join('')}</div>`;
    } else {
      const ft = degreeTier('forged');
      const target = Math.min(ft + 1, 3);
      const atTarget = DEGREE.filter(b => degreeTier(b.id) >= target).length;
      el.innerHTML = `${sw}
        <div class="st-card st-row st-forged-row">
          ${tileHtml('forged')}
          <div class="st-grow">
            <div class="st-row st-between"><span class="st-bname">Forged</span><span class="st-sub">${ft ? TIER_NAMES[ft - 1] : 'locked'}</span></div>
            <div class="st-sub">${ft >= 3 ? 'every degree badge at gold' : `${atTarget} / ${DEGREE.length} degree badges at ${TIER_NAMES[target - 1]}`}</div>
            <div class="st-bar"><div class="st-bar-in st-bar-${target}" style="width:${ft >= 3 ? 100 : Math.round((atTarget / DEGREE.length) * 100)}%"></div></div>
          </div>
        </div>
        <div class="st-card st-list">${DEGREE.map(b => chaseRow(b, ix)).join('')}</div>
        <div class="st-row st-gap st-sub"><span><i class="st-pip st-pip-1"></i>bronze</span><span><i class="st-pip st-pip-2"></i>silver</span><span><i class="st-pip st-pip-3"></i>gold</span></div>`;
    }
  }

  // ---------- Plan tab: semester + backup ----------
  let semFormOpen = false;
  window.studyToggleSemForm = () => { semFormOpen = !semFormOpen; renderPlanExtra(); };
  window.studyAddSemester = (e) => {
    if (e) e.preventDefault();
    const v = (id) => (document.getElementById(id) || {}).value || '';
    const s = { id: 'sem_' + Date.now().toString(36), start: v('sem-start'), end: v('sem-end'), breakStart: v('sem-bs') || null, breakEnd: v('sem-be') || null };
    const err = (m) => { const el = document.getElementById('sem-err'); if (el) el.textContent = m; };
    if (!ISO_DATE_REGEX.test(s.start) || !ISO_DATE_REGEX.test(s.end)) return err('Start and end needed.');
    if (s.end <= s.start) return err('End before start.');
    if ((s.breakStart && !s.breakEnd) || (!s.breakStart && s.breakEnd)) return err('Reading week needs both dates.');
    if (s.breakStart && (s.breakStart < s.start || s.breakEnd > s.end || s.breakEnd < s.breakStart)) return err('Reading week outside the semester.');
    if (semesters.some(o => s.start <= o.end && s.end >= o.start)) return err('Overlaps another semester.');
    semesters.push(s);
    semesters.sort((a, b) => (a.start < b.start ? -1 : 1));
    saveSemesters();
    semFormOpen = false;
    invalidate();
    render();
  };
  window.studyDeleteSemester = (id) => {
    const s = semesters.find(x => x.id === id);
    if (!s || semesterLocked(s)) return;
    semesters = semesters.filter(x => x.id !== id);
    saveSemesters();
    invalidate();
    render();
  };

  let backupInfo = null;      // { count, bytes } of photos not backed up yet
  function refreshBackupInfo() {
    idb.keys().then(async (keys) => {
      const fresh = (keys || []).filter(k => !backedUp.has(k));
      let bytes = 0;
      for (const k of fresh) { const r = await idb.get(k).catch(() => null); if (r && r.blob) bytes += r.blob.size; }
      backupInfo = { count: fresh.length, bytes };
      const el = document.getElementById('backup-info');
      if (el) el.textContent = backupInfoText();
    }).catch(() => {});
  }
  const backupInfoText = () => backupInfo ? `${backupInfo.count} new photo${backupInfo.count === 1 ? '' : 's'} · ${(backupInfo.bytes / 1048576).toFixed(1)} MB` : '';

  function renderPlanExtra() {
    const el = document.getElementById('plan-extra');
    if (!el) return;
    const t = getTodayString();
    const rows = semesters.map(s => `
      <div class="st-semrow">
        <span class="st-bname">${semName(s)}</span>
        <span class="st-sub st-grow">${s.start.slice(5)} – ${s.end.slice(5)}${s.breakStart ? ` · <span class="st-c-amber">${s.breakStart.slice(5)} – ${s.breakEnd.slice(5)}</span>` : ''}</span>
        ${semesterLocked(s) ? `<span class="st-c-faint" title="Locked once the semester starts">${icon('lock', 'st-ic-sm')}</span>` : `<button onclick="studyDeleteSemester('${s.id}')" class="st-x" aria-label="Delete semester">×</button>`}
      </div>`).join('');
    const form = semFormOpen ? `
      <form onsubmit="studyAddSemester(event)" class="st-form">
        <label>start<input type="date" id="sem-start" min="${t}"></label>
        <label>end<input type="date" id="sem-end" min="${t}"></label>
        <label>reading wk<input type="date" id="sem-bs"></label>
        <label>to<input type="date" id="sem-be"></label>
        <div id="sem-err" class="st-err"></div>
        <div class="st-row st-gap"><button type="button" onclick="studyToggleSemForm()" class="st-btn">Cancel</button><button type="submit" class="st-btn st-btn-pri st-grow">Add</button></div>
      </form>` : `<div><button onclick="studyToggleSemForm()" class="st-btn st-btn-ghost">+ Semester</button></div>`;

    let lastExport = null;
    try { lastExport = localStorage.getItem(LAST_EXPORT_KEY); } catch (e) {}
    const days = lastExport ? Math.floor((Date.now() - Number(lastExport)) / 86400000) : null;
    const age = days === null ? 'never' : days === 0 ? 'today' : `${days}d ago`;
    const stale = days === null || days >= 7;
    el.innerHTML = `
      <div class="st-card">
        <div class="st-lbl">SEMESTERS</div>
        ${rows || '<div class="st-sub">No semester: every week is a break week.</div>'}
        ${form}
      </div>
      <div class="st-card">
        <div class="st-row st-between"><span class="st-lbl">BACKUP</span><span class="st-sub ${stale ? 'st-c-amber' : ''}">${age}</span></div>
        <div id="backup-info" class="st-sub">${backupInfoText()}</div>
        <div><button onclick="studyExport('backup')" class="st-btn st-btn-pri" ${building ? 'disabled' : ''}>${icon('download', 'st-ic')}${building === 'backup' ? 'Building' : pending && pending.kind === 'backup' ? 'Save zip' : 'Back up'}</button></div>
      </div>`;
    refreshBackupInfo();
  }

  // ---------- Zip (stored, no compression: photos are JPEG already) ----------
  const CRC_T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC_T[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function makeZip(files) {
    const enc = new TextEncoder();
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const parts = [], central = [];
    let offset = 0;
    files.forEach(f => {
      const name = enc.encode(f.name);
      const crc = crc32(f.data);
      const size = f.data.length;
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
      lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true); lh.setUint32(14, crc, true);
      lh.setUint32(18, size, true); lh.setUint32(22, size, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, f.data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
      ch.setUint16(10, 0, true); ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true); ch.setUint32(16, crc, true);
      ch.setUint32(20, size, true); ch.setUint32(24, size, true); ch.setUint16(28, name.length, true);
      ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), name);
      offset += 30 + name.length + size;
    });
    const cdSize = central.reduce((a, b) => a + b.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: 'application/zip' });
  }
  async function readZip(buf) {
    const dv = new DataView(buf), u8 = new Uint8Array(buf);
    let eocd = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65558); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw new Error('Not a zip file.');
    const n = dv.getUint16(eocd + 10, true);
    let p = dv.getUint32(eocd + 16, true);
    const dec = new TextDecoder();
    const out = {};
    for (let k = 0; k < n; k++) {
      if (dv.getUint32(p, true) !== 0x02014b50) throw new Error('Damaged zip.');
      const method = dv.getUint16(p + 10, true);
      const csize = dv.getUint32(p + 20, true);
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
      const lo = dv.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nl));
      const start = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true);
      const raw = u8.subarray(start, start + csize);
      if (method === 0) out[name] = raw;
      else if (method === 8 && typeof DecompressionStream !== 'undefined') {
        const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        out[name] = new Uint8Array(await new Response(stream).arrayBuffer());
      } else throw new Error('Unsupported zip: use the one Iron made.');
      p += 46 + nl + xl + cl;
    }
    return out;
  }

  const csvCell = (v) => { const s = String(v === null || v === undefined ? '' : v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  // Same columns as the old CSV export, so old backups and this file read the same way
  function workoutsCSV() {
    const headers = ['Date', 'Workout', 'Exercise', 'Set', 'Weight', 'Target Reps', 'Actual Reps', 'Notes', 'IsDeload'];
    const rows = records.map(r => [r.date, r.workout, '"' + (r.exercise || '').replace(/"/g, '""') + '"', r.set, r.weight, r.targetReps,
      r.actualReps !== null ? r.actualReps : '', '"' + (r.notes || '').replace(/"/g, '""') + '"', isRecordDeload(r) ? 'true' : 'false']);
    return [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  }
  // Readable file names: 2027-01-14_ETS_start.jpg (a second session that day gets _2)
  function photoNames(sessions) {
    const used = {};
    const names = {};
    sessions.slice().sort((a, b) => a.start - b.start).forEach(s => {
      const base = `${s.date}_${s.place}`;
      used[base] = (used[base] || 0) + 1;
      const sfx = used[base] > 1 ? '_' + used[base] : '';
      names[s.id] = { start: `photos/${base}${sfx}_start.jpg`, end: `photos/${base}${sfx}_end.jpg` };
    });
    return names;
  }
  function studyCSV(names) {
    const head = ['id', 'date', 'place', 'start', 'end', 'minutes', 'start_photo', 'end_photo', 'void'];
    const rows = study.slice().sort((a, b) => a.start - b.start).map(s => [s.id, s.date, s.place, new Date(s.start).toISOString(),
      s.end ? new Date(s.end).toISOString() : '', s.end ? Math.round((s.end - s.start) / 60000) : '',
      names[s.id] ? names[s.id].start : '', names[s.id] && s.end ? names[s.id].end : '', s.void ? 'true' : 'false'].map(csvCell).join(','));
    return [head.join(','), ...rows].join('\n');
  }

  let building = null;    // 'backup' | 'semester' while a zip is built
  let pending = null;     // { kind, blob, name, photoIds } ready to save
  window.studyExport = async (kind) => {
    if (building) return;
    if (pending && pending.kind === kind) { await deliverPending(); return; }
    building = kind;
    pending = null;
    rerenderExportButtons();
    try {
      const enc = new TextEncoder();
      const names = photoNames(study);
      const files = [
        { name: 'workouts.csv', data: enc.encode(workoutsCSV()) },
        { name: 'study.csv', data: enc.encode(studyCSV(names)) },
        { name: 'semesters.json', data: enc.encode(JSON.stringify(semesters, null, 1)) },
        { name: 'badges.json', data: enc.encode(JSON.stringify({ launchWeek, ...badgeStore }, null, 1)) }
      ];
      const sem = kind === 'semester' ? semesters.find(s => s.id === albumSem) : null;
      const photoIds = [];
      for (const s of study) {
        if (kind === 'semester' && sem && (s.date < sem.start || s.date > sem.end)) continue;
        for (const part of ['s', 'e']) {
          const pid = `p_${s.id}_${part}`;
          if (kind === 'backup' && backedUp.has(pid)) continue;
          const rec = await idb.get(pid).catch(() => null);
          if (!rec || !rec.blob || !names[s.id]) continue;
          files.push({ name: part === 's' ? names[s.id].start : names[s.id].end, data: new Uint8Array(await rec.blob.arrayBuffer()) });
          photoIds.push(pid);
        }
      }
      const label = kind === 'semester' ? (sem ? semName(sem) : 'all') : getTodayString();
      pending = { kind, blob: makeZip(files), name: kind === 'semester' ? `iron_${label}.zip` : `iron_backup_${label}.zip`, photoIds };
    } catch (err) {
      console.error(err);
      showNotification('Backup failed.');
    }
    building = null;
    rerenderExportButtons();
    if (pending) showNotification(`Zip ready (${(pending.blob.size / 1048576).toFixed(1)} MB): tap Save zip.`);
  };
  // Sharing needs a fresh tap on iPhone, so building and saving are two taps
  async function deliverPending() {
    const p = pending;
    if (!p) return;
    const file = new File([p.blob], p.name, { type: 'application/zip' });
    let ok = false;
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); ok = true; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    if (!ok) {
      const url = URL.createObjectURL(p.blob);
      const a = document.createElement('a');
      a.href = url; a.download = p.name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 15000);
      ok = true;
    }
    p.photoIds.forEach(id => backedUp.add(id));
    saveBacked();
    try { localStorage.setItem(LAST_EXPORT_KEY, String(Date.now())); } catch (e) {}
    pending = null;
    updateBadge();
    rerenderExportButtons();
    showNotification('Backup saved.');
  }
  function rerenderExportButtons() {
    if (currentMode === 'plan') renderPlanExtra();
    if (currentMode === 'stats' && statsSub === 'album') renderAlbum();
  }

  // Import: a zip from Iron restores everything; a CSV still restores workouts only
  const _origImport = window.importCSV;
  window.importCSV = async (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!/\.zip$/i.test(file.name)) { _origImport(event); return; }
    try {
      const entries = await readZip(await file.arrayBuffer());
      const dec = new TextDecoder();
      if (entries['semesters.json']) { const s = JSON.parse(dec.decode(entries['semesters.json'])); if (Array.isArray(s)) { semesters = s; saveSemesters(); } }
      if (entries['badges.json']) {
        const b = JSON.parse(dec.decode(entries['badges.json']));
        if (b && b.earned) {
          if (b.launchWeek) { launchWeek = b.launchWeek; try { localStorage.setItem(LAUNCH_KEY, launchWeek); } catch (e) {} }
          Object.keys(b.earned).forEach(id => {
            const mine = badgeStore.earned[id] || (badgeStore.earned[id] = []);
            b.earned[id].forEach(o => { if (!mine.some(m => m.k === o.k)) mine.push(o); });
          });
          badgeStore.maxStreak = Math.max(badgeStore.maxStreak || 0, b.maxStreak || 0);
          saveBadges();
        }
      }
      let photos = 0;
      if (entries['study.csv']) {
        const rows = parseRFC4180CSV(dec.decode(entries['study.csv'])).filter(r => r.length >= 9 && r[0] && r[0] !== 'id');
        for (const r of rows) {
          const [id, date, place, start, end, , sp, ep, vd] = r;
          if (!ISO_DATE_REGEX.test(date)) continue;
          const s = { id, date, place: PLACES[place] ? place : 'ETS', start: Date.parse(start), end: end ? Date.parse(end) : null, void: vd === 'true' };
          if (isNaN(s.start)) continue;
          const i = study.findIndex(x => x.id === id);
          if (i >= 0) study[i] = s; else study.push(s);
          for (const [name, part] of [[sp, 's'], [ep, 'e']]) {
            if (!name || !entries[name]) continue;
            const pid = `p_${id}_${part}`;
            const blob = new Blob([entries[name]], { type: 'image/jpeg' });
            let thumb = blob;
            try { const { img, url } = await loadImage(blob); thumb = (await toJpeg(img, 256, 0.7)) || blob; URL.revokeObjectURL(url); } catch (e) {}
            await idb.put({ id: pid, blob, thumb, date }).catch(() => {});
            backedUp.add(pid);
            photos++;
          }
        }
        saveStudy();
        saveBacked();
      }
      invalidate();
      if (entries['workouts.csv']) {
        const wf = new File([entries['workouts.csv']], 'workouts.csv', { type: 'text/csv' });
        _origImport({ target: { files: [wf], value: '' } });   // re-renders and notifies
      } else {
        render();
      }
      setTimeout(() => showNotification(`Restored: ${study.length} sessions, ${photos} photos.`), 3700);
    } catch (err) {
      console.error(err);
      showNotification(err && err.message ? err.message : 'Import failed.');
    }
    event.target.value = '';
  };

  // ---------- Celebrations ----------
  window.getCompletedWeeks = combinedCompleteWeeks;

  window.weekCardHtml = function (weekKey, forceStreak = false) {
    const ix = getIx();
    const wi = weekInfo(weekKey, ix);
    const rc = getWeekRecap(weekKey);
    const { streak } = computeStreak(ix);
    const isThisWeek = weekKey === weekStartKey(getTodayString());
    const showStreak = forceStreak || (isThisWeek && streak > 0);
    const big = showStreak ? streak : wi.g;
    const from = showStreak ? Math.max(0, streak - 1) : 0;
    const sessions = wi.days.flatMap(d => ix.libDays.get(d) || []);
    const ms = sessions.reduce((a, s) => a + s.end - s.start, 0);
    const earnedThisWeek = [];
    Object.keys(badgeStore.earned).forEach(id => {
      const list = badgeStore.earned[id];
      list.forEach(o => {
        const inWeek = BADGE_BY_ID[id] && BADGE_BY_ID[id].kind === 'weekly' ? o.k === weekKey : (o.d >= wi.days[0] && o.d <= wi.days[6]);
        if (inWeek) earnedThisWeek.push(BADGE_BY_ID[id] ? BADGE_BY_ID[id].name + (o.tier ? ' ' + TIER_NAMES[o.tier - 1] : '') : id);
      });
    });
    const kicker = !wi.school ? 'BREAK WEEK DONE' : rc.isDeload ? 'DELOAD WEEK DONE' : 'WEEK COMPLETE';
    return `
      <div class="celebrate-card">
        <div class="celebrate-kicker${rc.isDeload ? ' amber' : ''}">${kicker}</div>
        <div class="celebrate-title">${fmtShortDate(weekKey)} – ${fmtShortDate(addDaysKey(weekKey, 6))}</div>
        <div class="celebrate-num">
          <div class="celebrate-ring"></div><div class="celebrate-ring d2"></div>
          ${showStreak ? `<svg class="celebrate-flame" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${FLAME_PATH}"/></svg>` : ''}
          <div class="celebrate-big" data-count-from="${from}" data-count-to="${big}">${big}</div>
          <div class="celebrate-unit">${showStreak ? 'week streak' : `workout${big === 1 ? '' : 's'}`}</div>
        </div>
        <div class="celebrate-stats">
          <div class="celebrate-stat"><div class="v">${wi.g}</div><div class="l">workouts</div></div>
          <div class="celebrate-stat"><div class="v">${wi.l}</div><div class="l">library</div></div>
          <div class="celebrate-stat"><div class="v">${fmtDur(ms)}</div><div class="l">studied</div></div>
          <div class="celebrate-stat"><div class="v${rc.prLifts.length ? ' green' : ''}">${rc.prLifts.length}</div><div class="l">PRs</div></div>
        </div>
        ${sessions.length ? `<div class="st-cel-photos">${sessions.slice(0, 7).map(s => `<img data-photo="p_${s.id}_s" alt="">`).join('')}</div>` : ''}
        ${earnedThisWeek.length ? `<div class="celebrate-prs">${earnedThisWeek.map(n => `<b>${escapeHTML(n)}</b>`).join(' · ')}</div>` : ''}
        <div class="celebrate-hint">tap to close</div>
      </div>`;
  };

  function badgeCardHtml(item) {
    const b = BADGE_BY_ID[item.id];
    if (!b) return '';
    const sub = b.kind === 'degree' ? `${b.tiers[item.tier - 1]} ${b.unit}` : b.def;
    const meta = b.kind === 'degree' ? TIER_NAMES[item.tier - 1].toUpperCase() : `×${item.count}`;
    return `
      <div class="celebrate-card">
        <div class="celebrate-kicker amber">UNLOCKED</div>
        <div class="st-cel-tile">${tileHtml(item.id, { lg: true, tier: item.tier, sem: item.sem, force: true })}</div>
        <div class="st-cel-name">${escapeHTML(b.name)}</div>
        <div class="celebrate-sub">${escapeHTML(sub)}</div>
        <div class="st-cel-meta">${meta}${item.sem ? ' · ' + escapeHTML(item.sem) : ''} · ${fmtShortDate(item.d)}</div>
        <div class="celebrate-hint">tap to close</div>
      </div>`;
  }

  function forgedCardHtml(item) {
    const ix = getIx();
    const weeks = combinedCompleteWeeks().length;
    const rings = [1, 2, 3].slice(0, item.tier).map(i => `<div class="st-fr st-fr-${i}" style="animation-delay:${0.6 + i * 0.5}s"></div>`).join('');
    return `
      <div class="celebrate-card st-forged-cel">
        <div class="st-forged-stage">
          ${rings}
          <div class="st-forged-tile">${tileHtml('forged', { lg: true, tier: item.tier })}</div>
        </div>
        <div class="st-forged-text" style="animation-delay:${0.9 + item.tier * 0.5}s">
          <div class="celebrate-kicker">FORGED</div>
          <div class="st-cel-name">${TIER_NAMES[item.tier - 1].toUpperCase()}</div>
          <div class="st-cel-meta">${fmtShortDate(item.d)} ${item.d.slice(0, 4)}</div>
          <div class="celebrate-stats" style="grid-template-columns:repeat(3,minmax(0,1fr))">
            <div class="celebrate-stat"><div class="v">${weeks}</div><div class="l">weeks</div></div>
            <div class="celebrate-stat"><div class="v">${ix.libDays.size}</div><div class="l">library</div></div>
            <div class="celebrate-stat"><div class="v">${Array.from(ix.gymDays).filter(d => d >= launchWeek).length}</div><div class="l">workouts</div></div>
          </div>
        </div>
        <div class="celebrate-hint">tap to close</div>
      </div>`;
  }

  let closeLockedUntil = 0;
  window.showNextCelebration = function () {
    const el = document.getElementById('celebrate-overlay');
    const item = celebrationQueue.shift();
    if (!el || !item) { celebrationOpen = false; return; }
    let html = '';
    if (item.type === 'pr') html = prCardHtml(item.id);
    else if (item.type === 'week') html = weekCardHtml(item.week, !!item.streak);
    else if (item.type === 'badge') html = badgeCardHtml(item);
    else if (item.type === 'forged') html = forgedCardHtml(item);
    if (!html) { showNextCelebration(); return; }
    celebrationOpen = true;
    celebrationClosing = false;
    closeLockedUntil = item.type === 'forged' ? Date.now() + 2000 : 0;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    el.innerHTML = html;
    el.classList.remove('show');
    el.style.display = 'flex';
    void el.offsetWidth;
    el.classList.add('show');
    const num = el.querySelector('[data-count-to]');
    if (num) countUp(num);
    fillPhotos(el);
    if (item.type === 'forged') setTimeout(() => Haptics.triple(), 600 + item.tier * 500);
    clearTimeout(celebrationTimer);
  };
  const _origClose = window.closeCelebration;
  window.closeCelebration = () => { if (Date.now() < closeLockedUntil) return; _origClose(); };

  // Badge unlocks: a card for the first unlock of a weekly badge and for every semester/degree unlock;
  // repeats of a weekly badge only show in the notification bar
  function queueBadgeUnlocks(fresh) {
    const repeats = [];
    fresh.forEach(f => {
      const b = BADGE_BY_ID[f.id];
      if (!b) return;
      if (b.kind === 'forged') celebrationQueue.push({ type: 'forged', ...f });
      else if (b.kind === 'weekly' && f.count > 1) repeats.push(`${b.name} ×${f.count}`);
      else celebrationQueue.push({ type: 'badge', ...f });
    });
    if (repeats.length) showNotification('+ ' + repeats.join(' · '));
  }

  const _origCheck = window.checkCelebrations;
  window.checkCelebrations = function () {
    invalidate();
    _origCheck();
    const fresh = evaluateBadges();
    queueBadgeUnlocks(fresh);
    if (!celebrationOpen && celebrationQueue.length) showNextCelebration();
    if (fresh.length && currentMode === 'stats' && statsSub === 'badges') renderBadges();
  };

  // ---------- Layout + render ----------
  const style = document.createElement('style');
  style.textContent = [
    ".st-mb{margin-bottom:.75rem}",
    ".st-stack>*+*{margin-top:.75rem}",
    ".st-grid2{display:grid;gap:.75rem;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));margin-bottom:.25rem}",
    ".st-grid4{display:grid;gap:.625rem;grid-template-columns:repeat(2,minmax(0,1fr))}",
    "@media (min-width:768px){.st-grid4{grid-template-columns:repeat(4,minmax(0,1fr))}}",
    ".st-card{background:#0d1013;border:1px solid rgba(34,40,45,.8);border-radius:.25rem;padding:.75rem}",
    ".st-card>*+*{margin-top:.5rem}",
    ".st-row{display:flex;align-items:center;gap:.625rem}",
    ".st-card.st-row>*+*,.st-row>*+*{margin-top:0}",
    ".st-between{justify-content:space-between}",
    ".st-gap{gap:.5rem;flex-wrap:wrap}",
    ".st-grow{flex:1 1 0%;min-width:0}",
    ".st-lbl{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:10px;letter-spacing:.05em;text-transform:uppercase;color:#75808a}",
    ".st-sub{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;color:#75808a;line-height:1.4}",
    ".st-big{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:1.125rem;font-weight:700;color:#eaeef0;line-height:1.3}",
    ".st-empty{padding:1.5rem 0;text-align:center;grid-column:1/-1}",
    ".st-c-green{color:#57cc98}.st-c-amber{color:#e5a548}.st-c-dim{color:#55606a}.st-c-hi{color:#eaeef0;font-weight:500}",
    ".st-c-mute{color:#75808a}.st-c-faint{color:#323a41}.st-c-mid{color:#bcc4ca}",
    ".st-hdr{display:inline-flex;align-items:center;gap:.3rem}",
    ".st-flame{width:.75rem;height:.75rem}",
    ".st-warn{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;color:#e5a548;background:rgba(44,27,11,.6);border:1px solid rgba(106,66,26,.6);border-radius:.25rem;padding:.375rem .625rem;margin-bottom:.75rem}",
    ".st-seg{display:inline-flex;background:rgba(22,26,30,.8);border:1px solid #22282d;border-radius:.25rem;padding:2px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12px}",
    ".st-seg button{padding:.25rem .625rem;border-radius:.2rem;color:#9aa5ae;touch-action:manipulation}",
    ".st-seg button.on{background:#22282d;color:#eaeef0}",
    ".st-seg-top{margin-bottom:.25rem}",
    ".st-btn{display:inline-flex;align-items:center;justify-content:center;gap:.375rem;height:1.75rem;padding:0 .75rem;white-space:nowrap;border-radius:.25rem;border:1px solid #22282d;background:#16191e;color:#bcc4ca;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12px;touch-action:manipulation;transition:transform .15s,border-color .15s,color .15s}",
    ".st-btn:active{transform:scale(.97)}",
    ".st-btn:disabled{opacity:.5}",
    ".st-btn-pri{border-color:#323a41;color:#d8dde1;font-weight:500}",
    ".st-btn-pri:hover{border-color:#55606a;color:#eaeef0}",
    ".st-btn-ghost{background:transparent;border-style:dashed;border-color:#323a41;color:#9aa5ae}",
    ".st-wide{width:100%}",
    ".st-ic{width:.9rem;height:.9rem}",
    ".st-ic-sm{width:.75rem;height:.75rem}",
    ".st-thumb{width:3rem;height:3rem;border-radius:.25rem;object-fit:cover;background:#16191e;flex-shrink:0}",
    ".st-missing{visibility:hidden}",
    ".st-heat{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:3px}",
    ".st-hm{aspect-ratio:1;border-radius:2px;background:#16191e}",
    ".st-hm-on{background:#36b07e}.st-hm-break{background:rgba(106,66,26,.6)}.st-hm-future{background:transparent}",
    ".st-key{display:inline-block;width:.5rem;height:.5rem;border-radius:2px;margin-right:.3rem;vertical-align:middle}",
    ".st-pair{display:grid;grid-template-columns:1fr 1fr;gap:.5rem}",
    ".st-photo{width:100%;border-radius:.25rem;background:#16191e;display:block;object-fit:cover}",
    ".st-pair .st-photo{aspect-ratio:3/4}",
    ".st-album{display:grid;grid-template-columns:repeat(auto-fill,minmax(4.5rem,1fr));gap:3px}",
    ".st-album-cell{aspect-ratio:1;border-radius:2px;overflow:hidden;background:#16191e;padding:0}",
    ".st-album-cell img{width:100%;height:100%;object-fit:cover;display:block}",
    ".st-viewer{position:fixed;inset:0;z-index:55;display:none;align-items:center;justify-content:center;padding:1rem;background:rgba(9,9,11,.94);overflow-y:auto}",
    ".st-viewer-in{width:100%;max-width:24rem;display:flex;flex-direction:column;gap:.5rem;text-align:center;margin:auto}",
    ".st-list>*+*{margin-top:0}",
    ".st-brow{display:flex;align-items:center;gap:.625rem;width:100%;text-align:left;padding:.5rem 0;border-top:1px solid #16191e}",
    ".st-lbl+.st-brow,.st-list>.st-brow:first-child{border-top:0}",
    ".st-brow.st-static{cursor:default}",
    ".st-dim{opacity:.55}",
    ".st-bname{font-size:12px;font-weight:500;color:#eaeef0;display:inline-flex;align-items:center;gap:.3rem}",
    ".st-hr{width:.7rem;height:.7rem;color:#55606a}",
    ".st-count{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12px;color:#eaeef0;flex-shrink:0}",
    ".st-hist{display:flex;flex-wrap:wrap;gap:.25rem .5rem;margin-top:.3rem;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:10px;color:#9aa5ae}",
    ".st-pips{display:inline-flex;gap:3px}",
    ".st-pip{display:inline-block;width:6px;height:6px;border-radius:50%;background:#22282d;margin-right:.25rem;vertical-align:middle}",
    ".st-pips .st-pip{margin-right:0}",
    ".st-pip-1{background:#9aa5ae}.st-pip-2{background:#57cc98}.st-pip-3{background:#e5a548}",
    ".st-bar{height:3px;background:#22282d;border-radius:2px;margin-top:.35rem;overflow:hidden}",
    ".st-bar-in{height:3px;border-radius:2px}",
    ".st-bar-1{background:#9aa5ae}.st-bar-2{background:#57cc98}.st-bar-3{background:#e5a548}",
    ".st-forged-row{padding:.75rem}",
    ".st-semrow{display:flex;align-items:center;gap:.625rem;padding:.25rem 0}",
    ".st-x{color:#55606a;font-size:14px;line-height:1;padding:0 .25rem}",
    ".st-form{display:grid;grid-template-columns:1fr 1fr;gap:.625rem .5rem}",
    ".st-form label{display:flex;flex-direction:column;gap:.25rem;min-width:0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:10px;color:#75808a}",
    ".st-form input{display:block;width:100%;min-width:0;height:2rem;box-sizing:border-box;-webkit-appearance:none;appearance:none;background:#16191e;border:1px solid #22282d;border-radius:.25rem;padding:0 .5rem;color:#d8dde1;font-size:12px;line-height:2rem;text-align:left;color-scheme:dark}",
    ".st-form input::-webkit-date-and-time-value{text-align:left}",
    ".st-form>.st-row,.st-form>.st-err{grid-column:1/-1}",
    ".st-form>.st-row{margin-top:.25rem;padding-top:.625rem;border-top:1px solid #16191e}",
    ".st-err{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;color:#e5a548;min-height:0}",
    ".st-err:empty{display:none}",
    ".st-tile{width:2.5rem;height:2.5rem;border-radius:.6rem;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;flex-shrink:0;background:#0d1013;border:1px solid #22282d;color:#9aa5ae}",
    ".st-tile svg{width:1.25rem;height:1.25rem}",
    ".st-tile.st-sem{border-color:#323a41;color:#d8dde1}",
    ".st-tag{position:absolute;bottom:2px;right:2px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:8px;line-height:1;padding:1px 2px;border-radius:2px;background:#22282d;color:#9aa5ae}",
    ".st-tile.st-locked{border-style:dashed;border-color:#323a41;color:#3a434b;background:transparent;box-shadow:none}",
    ".st-tile.st-t1{background:#16191e;border-color:#9aa5ae;color:#bcc4ca;box-shadow:0 0 0 2px #09090b,0 0 0 3px #55606a}",
    ".st-tile.st-t2{background:#0b2a20;border-color:#57cc98;color:#57cc98;box-shadow:0 0 0 2px #09090b,0 0 0 3px #1b5743}",
    ".st-tile.st-t3{background:#1c140b;border-color:#e5a548;color:#e5a548;box-shadow:0 0 0 2px #09090b,0 0 0 3px #8a551d}",
    ".st-tile.st-t3:not(.st-forged)::after{content:\"\";position:absolute;top:0;left:-60%;width:35%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.22),transparent);transform:skewX(-20deg);animation:st-shine 3.4s ease-in-out infinite}",
    ".st-fe{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-weight:700;font-size:15px;line-height:1}",
    ".st-tile.st-forged.st-t1{box-shadow:0 0 14px 2px rgba(154,165,174,.4)}",
    ".st-tile.st-forged.st-t2{box-shadow:0 0 14px 2px rgba(87,204,152,.4)}",
    ".st-tile.st-forged.st-t3{box-shadow:0 0 14px 2px rgba(229,165,72,.4)}",
    ".st-tile.st-lg{width:5.5rem;height:5.5rem;border-radius:1.1rem}",
    ".st-tile.st-lg svg{width:2.75rem;height:2.75rem}",
    ".st-tile.st-lg .st-fe{font-size:2rem}",
    ".st-tile.st-lg .st-tag{font-size:10px;padding:2px 4px;bottom:5px;right:5px}",
    ".st-tile.st-forged.st-lg.st-t1{box-shadow:0 0 28px 4px rgba(154,165,174,.4)}",
    ".st-tile.st-forged.st-lg.st-t2{box-shadow:0 0 28px 4px rgba(87,204,152,.4)}",
    ".st-tile.st-forged.st-lg.st-t3{box-shadow:0 0 28px 4px rgba(229,165,72,.4)}",
    ".st-cel-tile{display:flex;justify-content:center;margin-top:1.75rem}",
    ".st-cel-name{margin-top:1.25rem;font-size:16px;font-weight:600;color:#eaeef0;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,sans-serif}",
    ".st-cel-meta{margin-top:.75rem;font-size:11px;color:#75808a}",
    ".st-cel-photos{display:flex;justify-content:center;gap:3px;margin-top:.75rem;opacity:0;animation:celebrate-fade .4s ease-out .65s forwards}",
    ".st-cel-photos img{width:2rem;height:2rem;border-radius:3px;object-fit:cover;background:#16191e}",
    ".st-forged-stage{position:relative;width:11rem;height:11rem;margin:0 auto;display:flex;align-items:center;justify-content:center}",
    ".st-forged-tile{opacity:0;animation:st-forge-in .7s ease-out .1s forwards}",
    ".st-fr{position:absolute;border-radius:1.6rem;opacity:0;animation:st-ring-in .45s ease-out forwards}",
    ".st-fr-1{inset:2.25rem;border:1px solid #9aa5ae}",
    ".st-fr-2{inset:1.5rem;border:1px solid #57cc98;border-radius:2rem}",
    ".st-fr-3{inset:.75rem;border:1px solid #e5a548;border-radius:2.4rem}",
    ".st-forged-text{opacity:0;animation:celebrate-fade .5s ease-out forwards}",
    "@keyframes st-shine{0%{left:-60%}55%,100%{left:130%}}",
    "@keyframes st-forge-in{0%{opacity:0;transform:scale(.6)}70%{opacity:1;transform:scale(1.06)}100%{opacity:1;transform:scale(1)}}",
    "@keyframes st-ring-in{0%{opacity:0;transform:scale(.85)}100%{opacity:1;transform:scale(1)}}",
    "@media (prefers-reduced-motion:reduce){",
    ".st-tile.st-t3::after{animation:none;display:none}",
    ".st-forged-tile,.st-fr,.st-forged-text,.st-cel-photos{animation:none;opacity:1}",
    "}"
  ].join('');
  document.head.appendChild(style);

  function mount() {
    const gym = document.getElementById('view-gym');
    if (gym && !document.getElementById('study-card')) {
      gym.insertAdjacentHTML('afterbegin', '<div id="study-warn" class="st-warn hidden"></div><div id="study-card" class="st-mb"></div>');
    }
    const stats = document.getElementById('view-stats');
    if (stats && !document.getElementById('stats-gym')) {
      const wrap = document.createElement('div');
      wrap.id = 'stats-gym';
      wrap.className = 'space-y-4';
      while (stats.firstChild) wrap.appendChild(stats.firstChild);
      stats.appendChild(wrap);
      stats.insertAdjacentHTML('afterbegin', '<div id="stats-sub" class="st-seg st-seg-top"></div>');
      stats.insertAdjacentHTML('beforeend', '<div id="stats-study" class="st-stack hidden"></div><div id="stats-album" class="st-stack hidden"></div><div id="stats-badges" class="st-stack hidden"></div>');
    }
    const plan = document.getElementById('view-plan');
    if (plan && !document.getElementById('plan-extra')) plan.insertAdjacentHTML('afterbegin', '<div id="plan-extra" class="st-grid2"></div>');
    const csvIn = document.getElementById('csv-file-input');
    if (csvIn) csvIn.accept = '.csv,.zip';
    const imp = document.querySelector('label[for="csv-file-input"]');
    if (imp) { imp.title = 'Import backup'; imp.setAttribute('aria-label', 'Import backup'); }
    const exp = document.getElementById('btn-export');
    if (exp) {
      exp.title = 'Back up'; exp.setAttribute('aria-label', 'Back up');
      exp.onclick = () => { currentMode = 'plan'; render(); if (!pending) studyExport('backup'); };
    }
  }

  const _origRender = window.render;
  window.render = function () {
    sweepVoid();
    invalidate();
    _origRender();
    renderStudyCard();
    const sub = document.getElementById('stats-sub');
    if (currentMode === 'stats') {
      sub.innerHTML = ['gym', 'study', 'album', 'badges'].map(v => `<button onclick="studySetStatsSub('${v}')" class="${statsSub === v ? 'on' : ''}">${v[0].toUpperCase() + v.slice(1)}</button>`).join('');
      ['gym', 'study', 'album', 'badges'].forEach(v => document.getElementById('stats-' + v).classList.toggle('hidden', v !== statsSub));
      const bw = document.getElementById('bw-container');
      if (bw && statsSub !== 'gym') bw.classList.add('hidden');
      if (statsSub === 'study') renderStudyStats();
      else if (statsSub === 'album') renderAlbum();
      else if (statsSub === 'badges') renderBadges();
    }
    if (currentMode === 'plan') renderPlanExtra();
  };

  // Elapsed time while a session is open; a new day voids a session left open
  let lastDay = getTodayString();
  setInterval(() => {
    const t = getTodayString();
    if (t !== lastDay) { lastDay = t; render(); return; }
    document.querySelectorAll('[data-elapsed]').forEach(e => { e.textContent = fmtDur(Date.now() - Number(e.dataset.elapsed)); });
  }, 30000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') render(); });

  mount();
  // Seed: unlocks that are already true on first run of this version show no cards
  if (!localStorage.getItem('iron_vault_badges')) evaluateBadges();
  render();
  window.__ironStudy = { getIx, weekInfo, computeStreak, evaluateBadges, makeZip, readZip, workoutsCSV, studyCSV, photoNames, isSchoolWeek, get study() { return study; }, get semesters() { return semesters; }, get badges() { return badgeStore; }, get launchWeek() { return launchWeek; }, set launchWeek(v) { launchWeek = v; } };
})();
