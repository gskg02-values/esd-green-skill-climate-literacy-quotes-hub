// ============================================================================
// THINK GREEN, THEN SKILL GREEN — PUBLIC-GOOD IMPACT COUNTER (js/impact-counter.js)
// Lightweight, cookie-free, ad-free global counter for Copies & Downloads.
// Uses Abacus (https://abacus.jasoncameron.dev) — free, open, zero-tracking
// integer counter API — with graceful localStorage fallback when offline.
// ============================================================================

(function () {
  const COUNTER_API_BASE = 'https://abacus.jasoncameron.dev';
  // Unique namespace for this public-good archive (letters, numbers, hyphens only)
  const COUNTER_NAMESPACE = 'think-green-skill-green-oer-2026';

  const LOCAL_KEY = 'tgtsg_local_impact_v1';
  let lastCopyTs = 0;
  let lastDownloadTs = 0;

  let state = {
    globalCopies: null,
    globalDownloads: null,
    localCopies: 0,
    localDownloads: 0,
    isOnlineSync: false
  };

  // --------------------------------------------------------------------------
  // Local Storage Helpers (Instant offline fallback & personal count)
  // --------------------------------------------------------------------------
  function loadLocalCounts() {
    try {
      const raw = JSON.parse(localStorage.getItem(LOCAL_KEY) || '{}');
      state.localCopies = Number(raw.copies) || 0;
      state.localDownloads = Number(raw.downloads) || 0;
    } catch (e) {}
  }

  function saveLocalCounts() {
    try {
      localStorage.setItem(
        LOCAL_KEY,
        JSON.stringify({
          copies: state.localCopies,
          downloads: state.localDownloads
        })
      );
    } catch (e) {}
  }

  // --------------------------------------------------------------------------
  // UI Rendering in Footer Bar
  // --------------------------------------------------------------------------
  function animateBump(el) {
    if (!el) return;
    el.classList.remove('impact-bump');
    void el.offsetWidth;
    el.classList.add('impact-bump');
  }

  function renderImpactUI(highlightKey) {
    const copyEl = document.getElementById('impactCopiesCount');
    const dlEl = document.getElementById('impactDownloadsCount');
    const statusEl = document.getElementById('impactSyncNote');

    const shownCopies =
      state.globalCopies !== null
        ? Math.max(state.globalCopies, state.localCopies)
        : state.localCopies;

    const shownDownloads =
      state.globalDownloads !== null
        ? Math.max(state.globalDownloads, state.localDownloads)
        : state.localDownloads;

    if (copyEl) {
      copyEl.textContent = shownCopies.toLocaleString();
      if (highlightKey === 'copies') animateBump(copyEl);
    }
    if (dlEl) {
      dlEl.textContent = shownDownloads.toLocaleString();
      if (highlightKey === 'downloads') animateBump(dlEl);
    }
    if (statusEl) {
      statusEl.textContent = state.isOnlineSync
        ? 'Live Community Count · Zero Cookies · Zero Ad-Tracking'
        : 'Offline / Local Device Count · Auto-syncs globally once online';
    }
  }

  // --------------------------------------------------------------------------
  // Global Integer Counter Calls (Abacus HTTPS + CORS, Zero Auth, Zero Cookies)
  // --------------------------------------------------------------------------
  async function fetchCurrentCount(key) {
    try {
      const res = await fetch(`${COUNTER_API_BASE}/get/${COUNTER_NAMESPACE}/${key}`, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store'
      });
      if (res.status === 404) {
        // Key has not been incremented yet -> starts cleanly at 0
        state.isOnlineSync = true;
        return 0;
      }
      if (!res.ok) return null;
      const data = await res.json();
      if (typeof data.value === 'number') {
        state.isOnlineSync = true;
        return data.value;
      }
    } catch (err) {
      // Offline or local firewall -> gracefully stay on localStorage fallback
    }
    return null;
  }

  async function hitGlobalCount(key) {
    try {
      const res = await fetch(`${COUNTER_API_BASE}/hit/${COUNTER_NAMESPACE}/${key}`, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store'
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (typeof data.value === 'number') {
        state.isOnlineSync = true;
        return data.value;
      }
    } catch (err) {
      // Graceful offline fallback
    }
    return null;
  }

  async function syncInitialCounts() {
    const [copies, downloads] = await Promise.all([
      fetchCurrentCount('copies'),
      fetchCurrentCount('downloads')
    ]);
    if (copies !== null) state.globalCopies = copies;
    if (downloads !== null) state.globalDownloads = downloads;
    renderImpactUI();
  }

  // --------------------------------------------------------------------------
  // Public Event Hooks (Debounced to prevent double-counting)
  // --------------------------------------------------------------------------
  function recordImpactCopy() {
    const now = Date.now();
    if (now - lastCopyTs < 1200) return;
    lastCopyTs = now;

    state.localCopies += 1;
    if (state.globalCopies !== null) state.globalCopies += 1;
    saveLocalCounts();
    renderImpactUI('copies');

    hitGlobalCount('copies').then(val => {
      if (val !== null) {
        state.globalCopies = val;
        renderImpactUI();
      }
    });
  }

  function recordImpactDownload() {
    const now = Date.now();
    if (now - lastDownloadTs < 1800) return;
    lastDownloadTs = now;

    state.localDownloads += 1;
    if (state.globalDownloads !== null) state.globalDownloads += 1;
    saveLocalCounts();
    renderImpactUI('downloads');

    hitGlobalCount('downloads').then(val => {
      if (val !== null) {
        state.globalDownloads = val;
        renderImpactUI();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 1-Click Bilingual Handout Downloader (.txt) & Print Helper
  // Works automatically across Room 1 (Numbers), Room 2 (Proverbs), Room 3 (280 Cards)
  // --------------------------------------------------------------------------
  function buildRoomHandoutText() {
    const header = [
      '========================================================================',
      'THINK GREEN, THEN SKILL GREEN | பசுமையாய் சிந்திப்போம், பிறகு செயல்படுவோம்',
      'BEYOND SUSTAINABILITY — THE CONTINUITY',
      'Open Educational Resource (OER) · UNESCO ESD for 2030 & UN SDGs',
      '========================================================================',
      ''
    ];

    // Room 3 (Home): 280 Thought Cards
    if (typeof THOUGHT_CARDS !== 'undefined' && Array.isArray(THOUGHT_CARDS)) {
      const ch = typeof activeChapter !== 'undefined' ? activeChapter : 'ALL';
      const subset = ch === 'ALL' ? THOUGHT_CARDS : THOUGHT_CARDS.filter(c => c.ch === ch);
      const list = subset.length > 0 ? subset : THOUGHT_CARDS;
      const lines = list.map(c =>
        [
          `[${c.id} · ${c.topic} | ${c.sdg} · UNESCO ${c.unescoPa}]`,
          `EN: "${c.en}"`,
          `TA: «${c.ta}»`,
          `Action (EN): ${c.ctaEn}`,
          `Action (TA): ${c.ctaTa}`,
          `Teacher Prompt: ${c.prompt}`,
          '------------------------------------------------------------------------'
        ].join('\n')
      );
      return {
        filename: ch === 'ALL' ? 'ThinkGreen_All_280_Thought_Cards.txt' : `ThinkGreen_${ch}_Thought_Cards.txt`,
        content: header.concat([`ARCHIVE SELECTION: ${ch} (${list.length} Bilingual Cards)`, ''], lines).join('\n')
      };
    }

    // Room 1: Planet in One Number
    if (typeof NUMBER_CARDS !== 'undefined' && Array.isArray(NUMBER_CARDS)) {
      const th = typeof activeTheme !== 'undefined' ? activeTheme : 'ALL';
      const subset = th === 'ALL' ? NUMBER_CARDS : NUMBER_CARDS.filter(c => c.theme === th);
      const list = subset.length > 0 ? subset : NUMBER_CARDS;
      const lines = list.map(c =>
        [
          `[${c.stat} — ${c.titleEn} | ${c.titleTa} | ${c.sdg}]`,
          `EN Hook: ${c.hookEn}`,
          `TA Hook: ${c.hookTa}`,
          `EN Fact: ${c.detailEn}`,
          `TA Fact: ${c.detailTa}`,
          '------------------------------------------------------------------------'
        ].join('\n')
      );
      return {
        filename: `ThinkGreen_OneNumber_${th}.txt`,
        content: header.concat([`PLANET IN ONE NUMBER: ${th} (${list.length} Statistics)`, ''], lines).join('\n')
      };
    }

    // Room 2: 100 Eco-Proverbs
    if (typeof PROVERBS_LIST !== 'undefined' && Array.isArray(PROVERBS_LIST)) {
      const ch = typeof activeChapter !== 'undefined' ? activeChapter : 'ALL';
      const subset =
        ch === 'ALL' || ch === 'FAVS'
          ? PROVERBS_LIST
          : PROVERBS_LIST.filter(p => p.ch === ch);
      const list = subset.length > 0 ? subset : PROVERBS_LIST;
      const lines = list.map(p =>
        [
          `[#${String(p.num).padStart(2, '0')} · ${p.topicEn} (${p.topicTa}) | ${p.sdg}]`,
          `TA: «${p.ta}»`,
          `Pronunciation: ${p.translit}`,
          `EN: "${p.en}"`,
          '------------------------------------------------------------------------'
        ].join('\n')
      );
      return {
        filename: ch === 'ALL' ? 'ThinkGreen_100_Eco_Proverbs.txt' : `ThinkGreen_Proverbs_${ch}.txt`,
        content: header.concat([`ECO-PROVERBS SELECTION: ${ch} (${list.length} Proverbs)`, ''], lines).join('\n')
      };
    }

    return null;
  }

  function downloadCurrentRoomSheet() {
    const handout = buildRoomHandoutText();
    if (!handout) return;

    const blob = new Blob(['\uFEFF' + handout.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = handout.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    recordImpactDownload();
    if (typeof showToast === 'function') {
      showToast(`Downloaded ${handout.filename}`);
    }
  }

  function printCurrentRoom() {
    recordImpactDownload();
    window.print();
  }

  // Expose globally for script.js, numbers.js, proverbs.js, and footer buttons
  window.recordImpactCopy = recordImpactCopy;
  window.recordImpactDownload = recordImpactDownload;
  window.downloadCurrentRoomSheet = downloadCurrentRoomSheet;
  window.printCurrentRoom = printCurrentRoom;

  // --------------------------------------------------------------------------
  // Automatic Passive Listeners (Manual Ctrl+C, Ctrl+P, and <a download>)
  // --------------------------------------------------------------------------
  document.addEventListener('copy', () => {
    const sel = window.getSelection ? String(window.getSelection()).trim() : '';
    if (sel.length >= 6) {
      recordImpactCopy();
    }
  });

  window.addEventListener('beforeprint', () => {
    recordImpactDownload();
  });

  document.addEventListener('click', (e) => {
    const link = e.target && e.target.closest ? e.target.closest('a[download]') : null;
    if (link) recordImpactDownload();
  });

  // Boot on DOM ready
  window.addEventListener('DOMContentLoaded', () => {
    loadLocalCounts();
    renderImpactUI();
    syncInitialCounts();
  });
})();
