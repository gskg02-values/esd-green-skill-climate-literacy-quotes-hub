// ============================================================================
// THINK GREEN, THEN SKILL GREEN — APPLICATION ENGINE (js/script.js)
// Reads PROJECT_META, CHAPTERS, and THOUGHT_CARDS from js/datas.js
// ============================================================================

const STORAGE_KEYS = {
  PLEDGES: 'tgtsg_pledged_cards_v1',
  THEME: 'tgtsg_theme_v1',
  LANG: 'tgtsg_lang_v1'
};

let activeChapter = 'CH01';
let pledgedIds = new Set();
let currentModalCardId = null;
let toastTimeout = null;

// ----------------------------------------------------------------------------
// Hydrate Hero Metadata Directly From datas.js
// ----------------------------------------------------------------------------
function hydrateProjectMeta() {
  if (typeof PROJECT_META === 'undefined') return;
  const map = {
    heroTitleEn: PROJECT_META.titleEn,
    heroTitleTa: PROJECT_META.titleTa,
    heroSubEn: PROJECT_META.subHeaderEn,
    heroSubTa: PROJECT_META.subHeaderTa,
    heroQuoteEn: PROJECT_META.heroQuoteEn,
    heroQuoteTa: PROJECT_META.heroQuoteTa
  };
  Object.entries(map).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el && value) el.textContent = value;
  });
}

// ----------------------------------------------------------------------------
// Safe LocalStorage Helpers
// ----------------------------------------------------------------------------
function loadSavedState() {
  try {
    const savedPledges = JSON.parse(localStorage.getItem(STORAGE_KEYS.PLEDGES) || '[]');
    if (Array.isArray(savedPledges)) {
      pledgedIds = new Set(savedPledges);
    }
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
    const savedLang = localStorage.getItem(STORAGE_KEYS.LANG);
    if (savedLang && ['both', 'ta', 'en'].includes(savedLang)) {
      setLanguageMode(savedLang, false);
    }
  } catch (err) {
    console.warn('Local storage unavailable:', err);
  }
  syncThemeIcons();
  updatePledgeCounter(false);
}

function savePledges() {
  try {
    localStorage.setItem(STORAGE_KEYS.PLEDGES, JSON.stringify(Array.from(pledgedIds)));
  } catch (err) {
    console.warn('Could not persist pledges:', err);
  }
}

// ----------------------------------------------------------------------------
// Theme Toggle (Warm Parchment <-> Calm Dark Forest)
// ----------------------------------------------------------------------------
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, isDark ? 'dark' : 'light');
  } catch (err) {}
  syncThemeIcons();
  showToast(isDark ? 'Calm Dark Forest Mode enabled' : 'Warm Parchment Mode enabled');
}

function syncThemeIcons() {
  const isDark = document.documentElement.classList.contains('dark');
  const sunIcon = document.getElementById('sunIcon');
  const moonIcon = document.getElementById('moonIcon');
  if (sunIcon && moonIcon) {
    sunIcon.classList.toggle('hidden', !isDark);
    moonIcon.classList.toggle('hidden', isDark);
  }
}

// ----------------------------------------------------------------------------
// Language Display Mode (Bilingual / தமிழ் / EN)
// ----------------------------------------------------------------------------
function setLanguageMode(mode, notify = true) {
  document.body.setAttribute('data-lang', mode);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-lang-btn') === mode;
    const isTamil = btn.getAttribute('data-lang-btn') === 'ta';
    btn.className = isActive
      ? `lang-btn ${isTamil ? 'font-tamil ' : ''}px-2.5 py-1 rounded-full transition-colors bg-forestDeep text-cream dark:bg-emeraldLeaf`
      : `lang-btn ${isTamil ? 'font-tamil ' : ''}px-2.5 py-1 rounded-full transition-colors text-slateInk dark:text-[#B8C9BF] hover:text-forestDeep dark:hover:text-cream`;
  });
  try {
    localStorage.setItem(STORAGE_KEYS.LANG, mode);
  } catch (err) {}
  if (notify) {
    const labels = {
      both: 'Bilingual View',
      ta: 'தமிழ் மட்டும் (Tamil View)',
      en: 'English View'
    };
    showToast(labels[mode]);
  }
}

// ----------------------------------------------------------------------------
// Mobile Navigation Toggle
// ----------------------------------------------------------------------------
function toggleMobileMenu(forceState) {
  const nav = document.getElementById('mobileNav');
  if (!nav) return;
  if (typeof forceState === 'boolean') {
    nav.classList.toggle('hidden', !forceState);
  } else {
    nav.classList.toggle('hidden');
  }
}

// ----------------------------------------------------------------------------
// Live Telemetry: Countdowns & Dynamic Archive Progress
// ----------------------------------------------------------------------------
const NAIROBI_TARGET = new Date('2027-01-13T00:00:00Z').getTime();
const ESD2030_TARGET = new Date('2030-01-01T00:00:00Z').getTime();

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

function updateCountdowns() {
  const now = Date.now();

  // UNESCO World Conference on ESD (Nairobi, Jan 13, 2027)
  const diffNairobi = Math.max(0, NAIROBI_TARGET - now);
  const nDays = Math.floor(diffNairobi / (1000 * 60 * 60 * 24));
  const nHours = Math.floor((diffNairobi / (1000 * 60 * 60)) % 24);
  const nMins = Math.floor((diffNairobi / (1000 * 60)) % 60);
  const nSecs = Math.floor((diffNairobi / 1000) % 60);

  document.getElementById('nDays').textContent = String(nDays).padStart(2, '0');
  document.getElementById('nHours').textContent = pad2(nHours);
  document.getElementById('nMins').textContent = pad2(nMins);
  document.getElementById('nSecs').textContent = pad2(nSecs);

  // UN ESD for 2030 Horizon (Jan 1, 2030)
  const diff2030 = Math.max(0, ESD2030_TARGET - now);
  const yDays = Math.floor(diff2030 / (1000 * 60 * 60 * 24));
  const yHours = Math.floor((diff2030 / (1000 * 60 * 60)) % 24);
  const yMins = Math.floor((diff2030 / (1000 * 60)) % 60);

  document.getElementById('yDays').textContent = yDays.toLocaleString();
  document.getElementById('yHours').textContent = pad2(yHours);
  document.getElementById('yMins').textContent = pad2(yMins);
}

function initArchiveTelemetry() {
  const liveCount = THOUGHT_CARDS.length;
  const totalTarget = PROJECT_META.totalCards || 280;
  const pct = Math.min(100, Math.round((liveCount / totalTarget) * 1000) / 10);

  // Dynamically count how many chapters currently have cards
  const liveChapterIds = new Set(THOUGHT_CARDS.map(c => c.ch));
  const liveChaptersCount = liveChapterIds.size;

  document.getElementById('liveCardsCount').textContent = liveCount;
  document.getElementById('totalCardsTarget').textContent = totalTarget;
  document.getElementById('progressPercentBadge').textContent = `${pct}%`;

  const chapterStatusEl = document.getElementById('liveChaptersStatus');
  if (chapterStatusEl) {
    chapterStatusEl.innerHTML = `<strong>${liveChaptersCount} of ${CHAPTERS.length}</strong> Chapters Live · Auto-Synced from <code class="text-[10px]">datas.js</code>`;
  }

  requestAnimationFrame(() => {
    setTimeout(() => {
      document.getElementById('archiveProgressBar').style.width = `${Math.max(pct, 4)}%`;
    }, 120);
  });
}

function updatePledgeCounter(animate = true) {
  const el = document.getElementById('pledgeCounterNumber');
  const card = document.getElementById('pledgeTelemetryCard');
  if (!el) return;
  el.textContent = pledgedIds.size;
  if (animate && card) {
    card.classList.remove('animate-pledge-pulse');
    void card.offsetWidth;
    card.classList.add('animate-pledge-pulse');
  }
}

// ----------------------------------------------------------------------------
// Chapter Pills Rendering
// ----------------------------------------------------------------------------
function getChapterCardCount(chId) {
  return THOUGHT_CARDS.filter(c => c.ch === chId).length;
}

function renderChapterPills() {
  const container = document.getElementById('chapterPillsContainer');
  if (!container) return;

  const allActive = activeChapter === 'ALL';
  const allBtn = `
    <button
      type="button"
      data-ch-pill="ALL" onclick="selectChapter('ALL')"
      class="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-semibold transition-all ${
        allActive
          ? 'bg-forestDeep text-cream dark:bg-emeraldLeaf border-forestDeep dark:border-emeraldLeaf shadow-sm'
          : 'bg-cream dark:bg-forestSurface text-forestDeep dark:text-cream border-museumBorder dark:border-forestBorder hover:border-emeraldLeaf'
      }"
    >
      <span>All Live</span>
      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${allActive ? 'bg-goldWarm text-forestDeep' : 'bg-sageMist dark:bg-forestMid text-emeraldLeaf dark:text-[#9FD6B9]'}">${THOUGHT_CARDS.length}</span>
    </button>
  `;

  const pillsHtml = CHAPTERS.map(ch => {
    const count = getChapterCardCount(ch.id);
    const isActive = activeChapter === ch.id;
    const isLive = count > 0;

    const baseClasses = isActive
      ? 'bg-forestDeep text-cream dark:bg-emeraldLeaf border-forestDeep dark:border-emeraldLeaf shadow-sm'
      : 'bg-cream dark:bg-forestSurface text-forestDeep dark:text-cream border-museumBorder dark:border-forestBorder hover:border-emeraldLeaf';

    const badgeHtml = isLive
      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-goldWarm text-forestDeep' : 'bg-sageMist dark:bg-forestMid text-emeraldLeaf dark:text-[#9FD6B9]'}">${count} live</span>`
      : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${isActive ? 'bg-white/20 text-cream' : 'bg-sand dark:bg-forestNight text-slateInk dark:text-[#8CA396]'}">0/20 · Next</span>`;

    return `
      <button
        type="button"
        data-ch-pill="${ch.id}" onclick="selectChapter('${ch.id}')"
        class="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-semibold transition-all ${baseClasses}"
      >
        <span class="font-bold opacity-80">${ch.id}</span>
        <span class="whitespace-nowrap">${ch.titleEn}</span>
        ${badgeHtml}
      </button>
    `;
  }).join('');

  container.innerHTML = allBtn + pillsHtml;
  requestAnimationFrame(updateChapterArrowStates);
}

function scrollChapterRail(direction) {
  const container = document.getElementById('chapterPillsContainer');
  if (!container) return;
  const scrollAmount = Math.max(260, Math.floor(container.clientWidth * 0.65));
  container.scrollBy({
    left: direction * scrollAmount,
    behavior: 'smooth'
  });
  // Ensure arrow states refresh both mid-scroll and after smooth scroll settles
  setTimeout(updateChapterArrowStates, 150);
  setTimeout(updateChapterArrowStates, 420);
}

function updateChapterArrowStates() {
  const container = document.getElementById('chapterPillsContainer');
  const leftBtn = document.getElementById('chapterScrollLeft');
  const rightBtn = document.getElementById('chapterScrollRight');
  if (!container || !leftBtn || !rightBtn) return;

  const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
  leftBtn.disabled = container.scrollLeft <= 4;
  rightBtn.disabled = container.scrollLeft >= maxScroll - 4;
}

function selectChapter(chId) {
  activeChapter = chId;
  renderChapterPills();
  renderCards();

  // Keep the selected pill cleanly visible inside the horizontal rail
  const container = document.getElementById('chapterPillsContainer');
  if (container) {
    const activeBtn = container.querySelector(`[data-ch-pill="${chId}"]`);
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
    setTimeout(updateChapterArrowStates, 380);
  }
}

// ----------------------------------------------------------------------------
// Cards Filtering & Rendering
// ----------------------------------------------------------------------------
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function handleFilterChange() {
  renderCards();
}

function resetFilters() {
  activeChapter = 'CH01';
  document.getElementById('searchInput').value = '';
  document.getElementById('sdgFilter').value = 'ALL';
  renderChapterPills();
  renderCards();
  showToast('Filters reset to Chapter 01');
}

function filterBySdgFromMatrix(sdgCode) {
  activeChapter = 'ALL';
  document.getElementById('sdgFilter').value = sdgCode;
  document.getElementById('searchInput').value = '';
  renderChapterPills();
  renderCards();
  scrollToArchive();
  showToast(`Filtered archive by ${sdgCode}`);
}

function scrollToArchive() {
  const el = document.getElementById('archive');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderCards() {
  const grid = document.getElementById('cardsGrid');
  const indicator = document.getElementById('activeChapterIndicator');
  const countLabel = document.getElementById('resultsCountLabel');
  const searchVal = (document.getElementById('searchInput').value || '').trim().toLowerCase();
  const sdgVal = document.getElementById('sdgFilter').value;

  const chapterObj = CHAPTERS.find(c => c.id === activeChapter);
  if (activeChapter === 'ALL') {
    indicator.textContent = `Showing All Live Chapters (${THOUGHT_CARDS.length} published)`;
  } else if (chapterObj) {
    indicator.textContent = `${chapterObj.id} · ${chapterObj.titleEn} (${chapterObj.titleTa})`;
  }

  // Upcoming (unpopulated) chapter view
  if (activeChapter !== 'ALL' && chapterObj && getChapterCardCount(activeChapter) === 0) {
    countLabel.textContent = '0 cards live yet';
    grid.innerHTML = `
      <div class="lg:col-span-2 rounded-3xl bg-cream dark:bg-forestSurface border border-dashed border-goldWarm/70 p-8 sm:p-10 text-center space-y-4 shadow-museum">
        <span class="inline-block px-3.5 py-1 rounded-full bg-goldSoft dark:bg-goldWarm/15 text-goldWarm text-xs font-bold uppercase tracking-wider">
          ${escapeHtml(chapterObj.part)} · Upcoming Batch
        </span>
        <div class="space-y-1">
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-forestDeep dark:text-cream">
            ${escapeHtml(chapterObj.id)}: ${escapeHtml(chapterObj.titleEn)}
          </h3>
          <p class="font-tamil text-lg text-emeraldLeaf dark:text-[#8CD1AC] font-semibold">
            ${escapeHtml(chapterObj.titleTa)}
          </p>
        </div>
        <p class="max-w-xl mx-auto text-sm text-slateInk dark:text-[#C5D5CC] leading-relaxed">
          This chapter is mapped for <strong>20 rhyming bilingual thought cards</strong> aligned with <strong>${escapeHtml(chapterObj.primarySdg)}</strong> (supporting ${escapeHtml(chapterObj.supportingSdg)}). Once drafted, pasting its 20 entries into <code class="px-1.5 py-0.5 rounded bg-sand dark:bg-forestNight">js/datas.js</code> will populate this gallery automatically.
        </p>
        <div class="pt-2 flex flex-wrap justify-center gap-3">
          <button type="button" onclick="selectChapter('ALL')" class="px-5 py-2.5 rounded-xl bg-forestDeep dark:bg-emeraldLeaf text-cream text-xs font-semibold hover:bg-emeraldLeaf transition-colors">
            Explore All ${THOUGHT_CARDS.length} Live Cards
          </button>
          <button type="button" onclick="selectChapter('CH01')" class="px-5 py-2.5 rounded-xl bg-sand dark:bg-forestNight text-forestDeep dark:text-cream text-xs font-semibold hover:bg-museumBorder transition-colors">
            ← Back to Chapter 01
          </button>
        </div>
      </div>
    `;
    return;
  }

  // Filter THOUGHT_CARDS by chapter, SDG, and bilingual search query
  const filtered = THOUGHT_CARDS.filter(card => {
    if (activeChapter !== 'ALL' && card.ch !== activeChapter) return false;
    if (sdgVal !== 'ALL' && card.sdg !== sdgVal) return false;
    if (searchVal) {
      const haystack = `${card.id} ${card.topic} ${card.en} ${card.ta} ${card.ctaEn} ${card.ctaTa} ${card.prompt} ${card.sdg} ${card.unescoPa}`.toLowerCase();
      if (!haystack.includes(searchVal)) return false;
    }
    return true;
  });

  countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? 'card' : 'cards'} shown`;

  if (filtered.length === 0) {
    const matchingChapters = CHAPTERS.filter(c => c.primarySdg === sdgVal || c.supportingSdg.includes(sdgVal));
    const upcomingNames = matchingChapters.map(c => `${c.id} (${c.titleEn})`).join(', ');
    grid.innerHTML = `
      <div class="lg:col-span-2 rounded-3xl bg-cream dark:bg-forestSurface border border-museumBorder dark:border-forestBorder p-8 text-center space-y-3">
        <h3 class="font-serif text-xl font-bold text-forestDeep dark:text-cream">No live cards match this filter yet</h3>
        <p class="text-sm text-slateInk dark:text-[#C5D5CC] max-w-xl mx-auto">
          ${sdgVal !== 'ALL' && upcomingNames
            ? `Cards primarily tagged <strong>${escapeHtml(sdgVal)}</strong> are scheduled in upcoming batches: <span class="text-emeraldLeaf dark:text-[#8CD1AC] font-medium">${escapeHtml(upcomingNames)}</span>.`
            : `Try another English or Tamil keyword, or view all ${THOUGHT_CARDS.length} live cards across all 14 chapters.`}
        </p>
        <div class="flex justify-center gap-3 pt-2">
          <button type="button" onclick="selectChapter('ALL'); document.getElementById('sdgFilter').value='ALL'; document.getElementById('searchInput').value=''; renderChapterPills(); renderCards();" class="px-4 py-2 rounded-xl bg-forestDeep dark:bg-emeraldLeaf text-cream text-xs font-semibold">
            Show All ${THOUGHT_CARDS.length} Live Cards
          </button>
        </div>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(card => {
    const isPledged = pledgedIds.has(card.id);
    return `
      <article class="thought-card rounded-3xl bg-cream dark:bg-forestSurface border border-museumBorder dark:border-forestBorder hover:border-emeraldLeaf/60 dark:hover:border-sageBright/70 p-5 sm:p-6 shadow-museum hover:shadow-museumHover flex flex-col justify-between gap-4">
        <div class="space-y-4">
          <!-- Top Meta Bar -->
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-museumBorder/70 dark:border-forestBorder/80">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-lg bg-forestDeep text-cream dark:bg-forestNight text-[11px] font-bold tracking-wider tabular-nums">
                ${escapeHtml(card.id)}
              </span>
              <span class="text-xs font-semibold text-slateInk dark:text-[#B8C9BF]">
                ${escapeHtml(card.topic)}
              </span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="px-2.5 py-0.5 rounded-full bg-sageMist dark:bg-emeraldLeaf/25 text-emeraldLeaf dark:text-[#9FD6B9] text-[10px] font-bold">
                ${escapeHtml(card.sdg)}
              </span>
              <span class="px-2.5 py-0.5 rounded-full bg-goldSoft dark:bg-goldWarm/15 text-goldWarm text-[10px] font-bold">
                ${escapeHtml(card.unescoPa)}
              </span>
            </div>
          </div>

          <!-- Bilingual Rhyming Thought Lines -->
          <div class="space-y-2.5">
            <p class="lang-en font-serif text-lg sm:text-[1.18rem] font-semibold text-forestDeep dark:text-cream leading-snug">
              “${escapeHtml(card.en)}”
            </p>
            <p class="lang-ta font-tamil text-[15px] sm:text-base font-semibold text-emeraldLeaf dark:text-[#95D5B2] leading-relaxed">
              «${escapeHtml(card.ta)}»
            </p>
          </div>

          <!-- Highlighted 1-Line Green Action CTA Box -->
          <div class="rounded-2xl bg-sageMist/80 dark:bg-forestNight/75 border border-emeraldLeaf/20 dark:border-forestBorder p-4 space-y-1.5">
            <div class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emeraldLeaf dark:text-[#8CD1AC]">
              <span>●</span>
              <span>1-Line Green Action CTA · தினசரி பசுமைச் செயல்</span>
            </div>
            <p class="lang-en text-xs sm:text-[13px] font-medium text-forestDeep dark:text-cream leading-relaxed">
              ${escapeHtml(card.ctaEn)}
            </p>
            <p class="lang-ta font-tamil text-xs sm:text-[13px] text-slateInk dark:text-[#C5D5CC] leading-relaxed">
              ${escapeHtml(card.ctaTa)}
            </p>
          </div>

          <!-- Expandable Teacher Classroom Prompt (UNESCO PA 3) -->
          <div>
            <button
              type="button"
              onclick="togglePromptDrawer('${card.id}')"
              aria-expanded="false"
              id="promptBtn-${card.id}"
              class="inline-flex items-center gap-2 text-xs font-semibold text-goldWarm hover:text-forestDeep dark:hover:text-cream transition-colors"
            >
              <span id="promptChevron-${card.id}" class="transition-transform duration-200 inline-block">▸</span>
              <span>Teacher Classroom Prompt (UNESCO PA 3)</span>
            </button>
            <div id="promptDrawer-${card.id}" class="hidden mt-2 rounded-xl bg-goldSoft/65 dark:bg-goldWarm/10 border border-goldWarm/40 px-3.5 py-2.5 text-xs text-forestDeep dark:text-[#E8DFC5] leading-relaxed">
              ${escapeHtml(card.prompt)}
            </div>
          </div>
        </div>

        <!-- Card Footer Actions -->
        <div class="no-print pt-3 border-t border-museumBorder/70 dark:border-forestBorder/80 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onclick="togglePledge('${card.id}')"
            class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isPledged
                ? 'bg-emeraldLeaf text-cream shadow-sm'
                : 'bg-parchment dark:bg-forestNight border border-emeraldLeaf/40 text-forestDeep dark:text-cream hover:bg-sageMist dark:hover:bg-forestMid'
            }"
          >
            <span>${isPledged ? '✓' : '○'}</span>
            <span class="font-tamil">${isPledged ? 'Committed Today · உறுதி எடுத்தேன்' : 'Commit Today / இன்று செய்வேன்'}</span>
          </button>

          <button
            type="button"
            id="copyBtn-${card.id}"
            onclick="copyCardText('${card.id}')"
            class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sand/70 dark:bg-forestNight hover:bg-sand dark:hover:bg-forestMid text-xs font-semibold text-slateInk dark:text-[#C5D5CC] transition-colors"
          >
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copy Card</span>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// ----------------------------------------------------------------------------
// Card Interactions: Teacher Drawer, Pledge Toggle, Clipboard Copy
// ----------------------------------------------------------------------------
function togglePromptDrawer(cardId) {
  const drawer = document.getElementById(`promptDrawer-${cardId}`);
  const chevron = document.getElementById(`promptChevron-${cardId}`);
  const btn = document.getElementById(`promptBtn-${cardId}`);
  if (!drawer) return;
  const isHidden = drawer.classList.toggle('hidden');
  if (chevron) chevron.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(90deg)';
  if (btn) btn.setAttribute('aria-expanded', String(!isHidden));
}

function togglePledge(cardId) {
  const added = !pledgedIds.has(cardId);
  if (added) {
    pledgedIds.add(cardId);
    showToast('Green action committed! இன்று செய்வேன்');
  } else {
    pledgedIds.delete(cardId);
    showToast('Action removed from today’s list');
  }
  savePledges();
  updatePledgeCounter(true);
  renderCards();
  if (currentModalCardId === cardId) {
    syncModalPledgeButton();
  }
}

function copyToClipboard(text) {
  if (typeof window.recordImpactCopy === 'function') window.recordImpactCopy();
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    return true;
  }
  return fallbackCopy(text);
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.top = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (err) {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

function formatCardForShare(card) {
  return [
    `[${card.id} · ${card.topic} | ${card.sdg} · UNESCO ${card.unescoPa}]`,
    `"${card.en}"`,
    `«${card.ta}»`,
    ``,
    `1-Line Green Action:`,
    `EN: ${card.ctaEn}`,
    `TA: ${card.ctaTa}`,
    ``,
    `Classroom Prompt: ${card.prompt}`,
    `— Think Green, Then Skill Green (UNESCO ESD for 2030 Archive)`
  ].join('\n');
}

function copyCardText(cardId) {
  const card = THOUGHT_CARDS.find(c => c.id === cardId);
  if (!card) return;
  copyToClipboard(formatCardForShare(card));

  const btn = document.getElementById(`copyBtn-${cardId}`);
  if (btn) {
    const original = btn.innerHTML;
    btn.innerHTML = `<span class="text-emeraldLeaf dark:text-[#8CD1AC] font-bold">✓ Copied!</span>`;
    setTimeout(() => { btn.innerHTML = original; }, 1600);
  }
  showToast(`Copied ${card.id} for sharing`);
}

// ----------------------------------------------------------------------------
// Spotlight Modal: Today's School Assembly Pick
// ----------------------------------------------------------------------------
function openAssemblyModal() {
  const modal = document.getElementById('assemblyModal');
  if (!modal) return;
  pickRandomCardForModal();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeAssemblyModal() {
  const modal = document.getElementById('assemblyModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

function pickRandomCardForModal() {
  if (THOUGHT_CARDS.length === 0) return;
  let candidate = THOUGHT_CARDS[Math.floor(Math.random() * THOUGHT_CARDS.length)];
  if (THOUGHT_CARDS.length > 1 && candidate.id === currentModalCardId) {
    const idx = (THOUGHT_CARDS.findIndex(c => c.id === currentModalCardId) + 1) % THOUGHT_CARDS.length;
    candidate = THOUGHT_CARDS[idx];
  }
  currentModalCardId = candidate.id;

  const body = document.getElementById('modalCardBody');
  body.innerHTML = `
    <div class="flex flex-wrap items-center gap-2">
      <span class="px-2.5 py-1 rounded-lg bg-forestDeep text-cream text-xs font-bold">${escapeHtml(candidate.id)}</span>
      <span class="text-xs font-semibold text-slateInk dark:text-[#B8C9BF]">${escapeHtml(candidate.topic)}</span>
      <span class="px-2.5 py-0.5 rounded-full bg-sageMist dark:bg-emeraldLeaf/25 text-emeraldLeaf dark:text-[#9FD6B9] text-[11px] font-bold">${escapeHtml(candidate.sdg)}</span>
      <span class="px-2.5 py-0.5 rounded-full bg-goldSoft dark:bg-goldWarm/15 text-goldWarm text-[11px] font-bold">${escapeHtml(candidate.unescoPa)}</span>
    </div>

    <div class="space-y-3 py-2">
      <h3 id="modalTitle" class="font-serif text-xl sm:text-2xl font-bold text-forestDeep dark:text-cream leading-snug">
        “${escapeHtml(candidate.en)}”
      </h3>
      <p class="font-tamil text-base sm:text-lg font-semibold text-emeraldLeaf dark:text-[#95D5B2] leading-relaxed">
        «${escapeHtml(candidate.ta)}»
      </p>
    </div>

    <div class="rounded-2xl bg-sageMist/90 dark:bg-forestNight border border-emeraldLeaf/25 p-4 space-y-1.5">
      <span class="text-[10px] font-bold uppercase tracking-widest text-emeraldLeaf dark:text-[#8CD1AC]">
        1-Line Green Action CTA · தினசரி பசுமைச் செயல்
      </span>
      <p class="text-sm font-medium text-forestDeep dark:text-cream">${escapeHtml(candidate.ctaEn)}</p>
      <p class="font-tamil text-sm text-slateInk dark:text-[#C5D5CC]">${escapeHtml(candidate.ctaTa)}</p>
    </div>

    <div class="rounded-2xl bg-goldSoft/75 dark:bg-goldWarm/10 border border-goldWarm/40 p-4 space-y-1">
      <span class="text-[10px] font-bold uppercase tracking-widest text-goldWarm">
        5-Minute Assembly / Classroom Prompt (UNESCO PA 3)
      </span>
      <p class="text-xs sm:text-sm text-forestDeep dark:text-[#E8DFC5]">${escapeHtml(candidate.prompt)}</p>
    </div>
  `;
  syncModalPledgeButton();
}

function syncModalPledgeButton() {
  const btn = document.getElementById('modalPledgeBtn');
  if (!btn || !currentModalCardId) return;
  const isPledged = pledgedIds.has(currentModalCardId);
  btn.textContent = isPledged ? '✓ Committed Today · உறுதி எடுத்தேன்' : 'Commit Today / இன்று செய்வேன்';
}

function toggleCurrentModalPledge() {
  if (currentModalCardId) togglePledge(currentModalCardId);
}

function copyCurrentModalCard() {
  const card = THOUGHT_CARDS.find(c => c.id === currentModalCardId);
  if (!card) return;
  copyToClipboard(formatCardForShare(card));
  showToast(`Copied ${card.id} for morning assembly`);
}

// ----------------------------------------------------------------------------
// Toast Notification Helper
// ----------------------------------------------------------------------------
function showToast(message) {
  const banner = document.getElementById('toastBanner');
  const msgEl = document.getElementById('toastMessage');
  if (!banner || !msgEl) return;
  msgEl.textContent = message;
  banner.classList.remove('opacity-0', 'translate-y-3');
  banner.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    banner.classList.add('opacity-0', 'translate-y-3');
    banner.classList.remove('opacity-100', 'translate-y-0');
  }, 2200);
}

// ----------------------------------------------------------------------------
// Boot Sequence
// ----------------------------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  // Guard if js/datas.js failed to load
  if (typeof THOUGHT_CARDS === 'undefined' || typeof CHAPTERS === 'undefined') {
    const grid = document.getElementById('cardsGrid');
    if (grid) {
      grid.innerHTML = `
        <div class="lg:col-span-2 rounded-3xl bg-cream border border-goldWarm p-8 text-center space-y-2">
          <h3 class="font-serif text-xl font-bold text-forestDeep">Data file not loaded</h3>
          <p class="text-sm text-slateInk">Please ensure <code>js/datas.js</code> is located in the <code>js/</code> folder beside <code>js/script.js</code>.</p>
        </div>
      `;
    }
    return;
  }

  hydrateProjectMeta();
  loadSavedState();
  updateCountdowns();
  setInterval(updateCountdowns, 1000);
  initArchiveTelemetry();
  renderChapterPills();
  renderCards();

  const chapterRail = document.getElementById('chapterPillsContainer');
  if (chapterRail) {
    chapterRail.addEventListener('scroll', updateChapterArrowStates, { passive: true });
    chapterRail.addEventListener('scrollend', updateChapterArrowStates, { passive: true });
    window.addEventListener('resize', updateChapterArrowStates);
    updateChapterArrowStates();
  }

  const modal = document.getElementById('assemblyModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.id === 'assemblyModal') closeAssemblyModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAssemblyModal();
  });
});
