// ============================================================================
// THINK GREEN, THEN SKILL GREEN — 100 PROVERBS ENGINE (js/proverbs.js)
// Reads PROVERB_META, PROVERB_CHAPTERS & PROVERBS_LIST from js/proverbs-data.js
// ============================================================================

const STORAGE_KEYS = {
  THEME: 'tgtsg_theme_v1',
  LANG: 'tgtsg_lang_v1',
  FAVS: 'tgtsg_fav_proverbs_v1',
  TRANSLIT: 'tgtsg_proverbs_translit_v1'
};

let activeChapter = 'ALL';
let savedProverbs = new Set();
let showTranslit = true;
let currentSpotlightId = null;
let toastTimeout = null;

// ----------------------------------------------------------------------------
// Shared State (Theme, Language, Favorites, Transliteration Toggle)
// ----------------------------------------------------------------------------
function loadSavedState() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
    const savedLang = localStorage.getItem(STORAGE_KEYS.LANG);
    if (savedLang && ['both', 'ta', 'en'].includes(savedLang)) {
      setLanguageMode(savedLang, false);
    }
    const favs = JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVS) || '[]');
    if (Array.isArray(favs)) savedProverbs = new Set(favs);

    const savedTranslit = localStorage.getItem(STORAGE_KEYS.TRANSLIT);
    if (savedTranslit === 'hide') {
      showTranslit = false;
      document.body.setAttribute('data-translit', 'hide');
    }
  } catch (err) {
    console.warn('Storage unavailable:', err);
  }
  syncThemeIcons();
  syncTranslitBtn();
  updateFavCounter();
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem(STORAGE_KEYS.THEME, isDark ? 'dark' : 'light'); } catch (e) {}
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

function setLanguageMode(mode, notify = true) {
  document.body.setAttribute('data-lang', mode);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-lang-btn') === mode;
    const isTamil = btn.getAttribute('data-lang-btn') === 'ta';
    btn.className = isActive
      ? `lang-btn ${isTamil ? 'font-tamil ' : ''}px-2.5 py-1 rounded-full transition-colors bg-forestDeep text-cream dark:bg-emeraldLeaf`
      : `lang-btn ${isTamil ? 'font-tamil ' : ''}px-2.5 py-1 rounded-full transition-colors text-slateInk dark:text-[#B8C9BF] hover:text-forestDeep dark:hover:text-cream`;
  });
  try { localStorage.setItem(STORAGE_KEYS.LANG, mode); } catch (e) {}
  if (notify) {
    const labels = { both: 'Bilingual View', ta: 'தமிழ் மட்டும் (Tamil View)', en: 'English View' };
    showToast(labels[mode]);
  }
}

function toggleTranslit() {
  showTranslit = !showTranslit;
  document.body.setAttribute('data-translit', showTranslit ? 'show' : 'hide');
  try { localStorage.setItem(STORAGE_KEYS.TRANSLIT, showTranslit ? 'show' : 'hide'); } catch (e) {}
  syncTranslitBtn();
  showToast(showTranslit ? 'Pronunciation guide shown' : 'Pronunciation guide hidden');
}

function syncTranslitBtn() {
  const btn = document.getElementById('translitToggleBtn');
  if (!btn) return;
  btn.textContent = showTranslit ? 'Aa · Hide Pronunciation' : 'Aa · Show Pronunciation';
}

function toggleMobileMenu(forceState) {
  const nav = document.getElementById('mobileNav');
  if (!nav) return;
  if (typeof forceState === 'boolean') nav.classList.toggle('hidden', !forceState);
  else nav.classList.toggle('hidden');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ----------------------------------------------------------------------------
// Telemetry & Progress
// ----------------------------------------------------------------------------
function updateProverbTelemetry() {
  const liveCount = PROVERBS_LIST.length;
  const target = (PROVERB_META && PROVERB_META.targetTotal) || 100;
  const pct = Math.min(100, Math.round((liveCount / target) * 1000) / 10);
  const liveChCount = new Set(PROVERBS_LIST.map(p => p.ch)).size;

  const liveEl = document.getElementById('provLiveCount');
  const targetEl = document.getElementById('provTargetCount');
  const pctEl = document.getElementById('provPctBadge');
  const chEl = document.getElementById('provLiveChapters');
  const bar = document.getElementById('provProgressBar');

  if (liveEl) liveEl.textContent = liveCount;
  if (targetEl) targetEl.textContent = target;
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (chEl) chEl.textContent = `${liveChCount} of ${PROVERB_CHAPTERS.length} Chapters Live`;
  if (bar) {
    requestAnimationFrame(() => {
      setTimeout(() => { bar.style.width = `${Math.max(pct, 4)}%`; }, 120);
    });
  }
}

function updateFavCounter() {
  const el = document.getElementById('provFavCount');
  if (el) el.textContent = savedProverbs.size;
}

// ----------------------------------------------------------------------------
// Chapter Pill Rail + L/R Arrows
// ----------------------------------------------------------------------------
function getProvChapterCount(chId) {
  return PROVERBS_LIST.filter(p => p.ch === chId).length;
}

function renderProverbPills() {
  const container = document.getElementById('provPillsContainer');
  if (!container) return;

  const allActive = activeChapter === 'ALL';
  const allBtn = `
    <button
      type="button"
      data-prov-pill="ALL"
      onclick="selectProvChapter('ALL')"
      class="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-semibold transition-all ${
        allActive
          ? 'bg-forestDeep text-cream dark:bg-emeraldLeaf border-forestDeep dark:border-emeraldLeaf shadow-sm'
          : 'bg-cream dark:bg-forestSurface text-forestDeep dark:text-cream border-museumBorder dark:border-forestBorder hover:border-emeraldLeaf'
      }"
    >
      <span>All Live</span>
      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${allActive ? 'bg-goldWarm text-forestDeep' : 'bg-sageMist dark:bg-forestMid text-emeraldLeaf dark:text-[#9FD6B9]'}">${PROVERBS_LIST.length}</span>
    </button>
  `;

  const favActive = activeChapter === 'FAVS';
  const favBtn = `
    <button
      type="button"
      data-prov-pill="FAVS"
      onclick="selectProvChapter('FAVS')"
      class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border text-xs font-semibold transition-all ${
        favActive
          ? 'bg-goldWarm text-forestDeep border-goldWarm shadow-sm'
          : 'bg-cream dark:bg-forestSurface text-forestDeep dark:text-cream border-museumBorder dark:border-forestBorder hover:border-goldWarm'
      }"
    >
      <span>★ Saved</span>
      <span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold ${favActive ? 'bg-forestDeep text-cream' : 'bg-goldSoft dark:bg-goldWarm/15 text-goldWarm'}">${savedProverbs.size}</span>
    </button>
  `;

  const pillsHtml = PROVERB_CHAPTERS.map(ch => {
    const count = getProvChapterCount(ch.id);
    const isActive = activeChapter === ch.id;
    const isLive = count > 0;

    const baseClasses = isActive
      ? 'bg-forestDeep text-cream dark:bg-emeraldLeaf border-forestDeep dark:border-emeraldLeaf shadow-sm'
      : 'bg-cream dark:bg-forestSurface text-forestDeep dark:text-cream border-museumBorder dark:border-forestBorder hover:border-emeraldLeaf';

    const badge = isLive
      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-goldWarm text-forestDeep' : 'bg-sageMist dark:bg-forestMid text-emeraldLeaf dark:text-[#9FD6B9]'}">${count} live</span>`
      : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${isActive ? 'bg-white/20 text-cream' : 'bg-sand dark:bg-forestNight text-slateInk dark:text-[#8CA396]'}">${ch.range}</span>`;

    return `
      <button
        type="button"
        data-prov-pill="${ch.id}"
        onclick="selectProvChapter('${ch.id}')"
        class="shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-semibold transition-all ${baseClasses}"
      >
        <span class="font-bold opacity-80">${ch.id}</span>
        <span class="whitespace-nowrap">${escapeHtml(ch.titleEn)}</span>
        ${badge}
      </button>
    `;
  }).join('');

  container.innerHTML = allBtn + favBtn + pillsHtml;
  requestAnimationFrame(updateProvArrows);
}

function scrollProvRail(direction) {
  const container = document.getElementById('provPillsContainer');
  if (!container) return;
  const amount = Math.max(260, Math.floor(container.clientWidth * 0.65));
  container.scrollBy({ left: direction * amount, behavior: 'smooth' });
  setTimeout(updateProvArrows, 150);
  setTimeout(updateProvArrows, 420);
}

function updateProvArrows() {
  const container = document.getElementById('provPillsContainer');
  const leftBtn = document.getElementById('provScrollLeft');
  const rightBtn = document.getElementById('provScrollRight');
  if (!container || !leftBtn || !rightBtn) return;
  const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
  leftBtn.disabled = container.scrollLeft <= 4;
  rightBtn.disabled = container.scrollLeft >= maxScroll - 4;
}

function selectProvChapter(chId) {
  activeChapter = chId;
  renderProverbPills();
  renderProverbs();
  const container = document.getElementById('provPillsContainer');
  if (container) {
    const activeBtn = container.querySelector(`[data-prov-pill="${chId}"]`);
    if (activeBtn) activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    setTimeout(updateProvArrows, 380);
  }
}

// ----------------------------------------------------------------------------
// Filtering & Rendering Proverb Cards
// ----------------------------------------------------------------------------
function handleProvFilter() {
  renderProverbs();
}

function resetProvFilters() {
  activeChapter = 'ALL';
  const s = document.getElementById('provSearchInput');
  const sdg = document.getElementById('provSdgFilter');
  if (s) s.value = '';
  if (sdg) sdg.value = 'ALL';
  renderProverbPills();
  renderProverbs();
  showToast('Showing all live proverbs');
}

function renderProverbs() {
  const grid = document.getElementById('proverbsGrid');
  const indicator = document.getElementById('provActiveIndicator');
  const countLabel = document.getElementById('provCountLabel');
  if (!grid) return;

  const searchVal = (document.getElementById('provSearchInput')?.value || '').trim().toLowerCase();
  const sdgVal = document.getElementById('provSdgFilter')?.value || 'ALL';
  const chObj = PROVERB_CHAPTERS.find(c => c.id === activeChapter);

  if (activeChapter === 'ALL') {
    indicator.textContent = `Showing All Live Proverbs (${PROVERBS_LIST.length} of ${PROVERB_META.targetTotal})`;
  } else if (activeChapter === 'FAVS') {
    indicator.textContent = `My Saved Eco-Proverbs (${savedProverbs.size})`;
  } else if (chObj) {
    indicator.textContent = `${chObj.id} · ${chObj.titleEn} (${chObj.titleTa})`;
  }

  // Upcoming chapter state
  if (chObj && getProvChapterCount(chObj.id) === 0) {
    countLabel.textContent = '0 proverbs live yet';
    grid.innerHTML = `
      <div class="lg:col-span-2 rounded-3xl bg-cream dark:bg-forestSurface border border-dashed border-goldWarm/70 p-8 sm:p-10 text-center space-y-4 shadow-museum">
        <span class="inline-block px-3.5 py-1 rounded-full bg-goldSoft dark:bg-goldWarm/15 text-goldWarm text-xs font-bold uppercase tracking-wider">
          Phrases ${escapeHtml(chObj.range)} · Upcoming Chapter
        </span>
        <div class="space-y-1">
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-forestDeep dark:text-cream">
            ${escapeHtml(chObj.id)}: ${escapeHtml(chObj.titleEn)}
          </h3>
          <p class="font-tamil text-lg text-emeraldLeaf dark:text-[#8CD1AC] font-semibold">
            ${escapeHtml(chObj.titleTa)}
          </p>
        </div>
        <p class="max-w-xl mx-auto text-sm text-slateInk dark:text-[#C5D5CC] leading-relaxed">
          This shelf is ready for <strong>10 rhyming Tamil &amp; English climate proverbs</strong> (${escapeHtml(chObj.sdg)}). Paste them into <code class="px-1.5 py-0.5 rounded bg-sand dark:bg-forestNight">js/proverbs-data.js</code> and this chapter will populate automatically.
        </p>
        <button type="button" onclick="selectProvChapter('ALL')" class="px-5 py-2.5 rounded-xl bg-forestDeep dark:bg-emeraldLeaf text-cream text-xs font-semibold hover:bg-emeraldLeaf transition-colors">
          ← Explore All ${PROVERBS_LIST.length} Live Proverbs
        </button>
      </div>
    `;
    return;
  }

  const filtered = PROVERBS_LIST.filter(p => {
    if (activeChapter === 'FAVS' && !savedProverbs.has(p.id)) return false;
    if (activeChapter !== 'ALL' && activeChapter !== 'FAVS' && p.ch !== activeChapter) return false;
    if (sdgVal !== 'ALL' && p.sdg !== sdgVal) return false;
    if (searchVal) {
      const hay = `${p.num} ${p.id} ${p.topicEn} ${p.topicTa} ${p.ta} ${p.translit} ${p.en} ${p.sdg}`.toLowerCase();
      if (!hay.includes(searchVal)) return false;
    }
    return true;
  });

  countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? 'proverb' : 'proverbs'} shown`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="lg:col-span-2 rounded-3xl bg-cream dark:bg-forestSurface border border-museumBorder dark:border-forestBorder p-8 text-center space-y-3">
        <h3 class="font-serif text-xl font-bold text-forestDeep dark:text-cream">
          ${activeChapter === 'FAVS' ? 'No proverbs saved yet' : 'No matching proverbs found'}
        </h3>
        <p class="text-sm text-slateInk dark:text-[#C5D5CC]">
          ${activeChapter === 'FAVS'
            ? 'Tap the ★ Save button on any proverb card to collect your favorites for speeches or assemblies.'
            : 'Try searching in Tamil (மழை), transliteration (mazhai), or English (rain).'}
        </p>
        <button type="button" onclick="resetProvFilters()" class="px-4 py-2 rounded-xl bg-forestDeep dark:bg-emeraldLeaf text-cream text-xs font-semibold">
          Show All ${PROVERBS_LIST.length} Live Proverbs
        </button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const isFav = savedProverbs.has(p.id);
    const numStr = String(p.num).padStart(2, '0');
    return `
      <article class="proverb-card rounded-3xl bg-cream dark:bg-forestSurface border border-museumBorder dark:border-forestBorder hover:border-emeraldLeaf/60 dark:hover:border-sageBright/70 p-5 sm:p-6 shadow-museum hover:shadow-museumHover flex flex-col justify-between gap-4">
        <div class="space-y-3.5">
          <!-- Meta Row -->
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-museumBorder/70 dark:border-forestBorder/80">
            <div class="flex items-center gap-2 min-w-0">
              <span class="px-2.5 py-1 rounded-lg bg-forestDeep text-cream dark:bg-forestNight text-[11px] font-bold tabular-nums shrink-0">
                #${numStr}
              </span>
              <div class="truncate">
                <span class="lang-en text-xs font-bold text-forestDeep dark:text-cream">${escapeHtml(p.topicEn)}</span>
                <span class="lang-en lang-ta text-slateInk/50 mx-1">·</span>
                <span class="lang-ta font-tamil text-xs font-semibold text-emeraldLeaf dark:text-[#8CD1AC]">${escapeHtml(p.topicTa)}</span>
              </div>
            </div>
            <span class="px-2.5 py-0.5 rounded-full bg-sageMist dark:bg-emeraldLeaf/25 text-emeraldLeaf dark:text-[#9FD6B9] text-[10px] font-bold shrink-0">
              ${escapeHtml(p.sdg)}
            </span>
          </div>

          <!-- Primary Tamil Proverb -->
          <p class="lang-ta font-tamil text-lg sm:text-[1.22rem] font-bold text-forestDeep dark:text-cream leading-relaxed">
            «${escapeHtml(p.ta)}»
          </p>

          <!-- Pronunciation / Transliteration Guide -->
          <p class="translit-line text-xs sm:text-[13px] italic text-goldWarm dark:text-[#E5C158] leading-relaxed">
            ${escapeHtml(p.translit)}
          </p>

          <!-- Crisp English Meaning -->
          <div class="lang-en rounded-2xl bg-parchment/90 dark:bg-forestNight/70 border border-museumBorder/70 dark:border-forestBorder px-4 py-3">
            <span class="block text-[10px] font-bold uppercase tracking-widest text-emeraldLeaf dark:text-[#8CD1AC] mb-1">
              English Meaning
            </span>
            <p class="font-serif text-[15px] sm:text-base text-charcoal dark:text-[#E6EFEA] leading-snug">
              “${escapeHtml(p.en)}”
            </p>
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="no-print pt-3 border-t border-museumBorder/70 dark:border-forestBorder/80 flex items-center justify-between gap-2">
          <button
            type="button"
            onclick="toggleFavProverb('${p.id}')"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              isFav
                ? 'bg-goldWarm text-forestDeep shadow-sm'
                : 'bg-parchment dark:bg-forestNight border border-museumBorder dark:border-forestBorder text-slateInk dark:text-[#C5D5CC] hover:border-goldWarm'
            }"
          >
            <span>${isFav ? '★' : '☆'}</span>
            <span>${isFav ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            id="copyProv-${p.id}"
            onclick="copyProverb('${p.id}')"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sand/75 dark:bg-forestNight hover:bg-sand dark:hover:bg-forestMid text-xs font-semibold text-slateInk dark:text-[#C5D5CC] transition-colors"
          >
            <span>Copy Proverb</span>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// ----------------------------------------------------------------------------
// Interactions: Save, Copy, Random Proverb Spotlight
// ----------------------------------------------------------------------------
function toggleFavProverb(id) {
  if (savedProverbs.has(id)) {
    savedProverbs.delete(id);
    showToast('Removed from saved proverbs');
  } else {
    savedProverbs.add(id);
    showToast('Saved proverb for speeches & assemblies ★');
  }
  try { localStorage.setItem(STORAGE_KEYS.FAVS, JSON.stringify(Array.from(savedProverbs))); } catch (e) {}
  updateFavCounter();
  renderProverbPills();
  renderProverbs();
}

function copyToClipboard(text) {
  if (typeof window.recordImpactCopy === 'function') window.recordImpactCopy();
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    return;
  }
  fallbackCopy(text);
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}

function formatProverbShare(p) {
  return [
    `[#${String(p.num).padStart(2, '0')} · ${p.topicEn} (${p.topicTa}) | ${p.sdg}]`,
    `«${p.ta}»`,
    `${p.translit}`,
    `Meaning: "${p.en}"`,
    `— Think Green, Then Skill Green (100 Climate Proverbs)`
  ].join('\n');
}

function copyProverb(id) {
  const p = PROVERBS_LIST.find(x => x.id === id);
  if (!p) return;
  copyToClipboard(formatProverbShare(p));
  const btn = document.getElementById(`copyProv-${id}`);
  if (btn) {
    const orig = btn.innerHTML;
    btn.innerHTML = `<span class="text-emeraldLeaf dark:text-[#8CD1AC] font-bold">✓ Copied!</span>`;
    setTimeout(() => { btn.innerHTML = orig; }, 1500);
  }
  showToast(`Copied Proverb #${String(p.num).padStart(2, '0')}`);
}

function openProvSpotlight() {
  const modal = document.getElementById('provSpotlightModal');
  if (!modal || PROVERBS_LIST.length === 0) return;
  pickRandomProverb();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeProvSpotlight() {
  const modal = document.getElementById('provSpotlightModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

function pickRandomProverb() {
  if (PROVERBS_LIST.length === 0) return;
  let p = PROVERBS_LIST[Math.floor(Math.random() * PROVERBS_LIST.length)];
  if (PROVERBS_LIST.length > 1 && p.id === currentSpotlightId) {
    const idx = (PROVERBS_LIST.findIndex(x => x.id === currentSpotlightId) + 1) % PROVERBS_LIST.length;
    p = PROVERBS_LIST[idx];
  }
  currentSpotlightId = p.id;
  document.getElementById('provSpotlightBody').innerHTML = `
    <div class="flex flex-wrap items-center gap-2">
      <span class="px-2.5 py-1 rounded-lg bg-forestDeep text-cream text-xs font-bold">#${String(p.num).padStart(2, '0')}</span>
      <span class="text-xs font-bold text-forestDeep dark:text-cream">${escapeHtml(p.topicEn)}</span>
      <span class="font-tamil text-xs font-semibold text-emeraldLeaf dark:text-[#8CD1AC]">${escapeHtml(p.topicTa)}</span>
      <span class="px-2.5 py-0.5 rounded-full bg-sageMist dark:bg-emeraldLeaf/25 text-emeraldLeaf dark:text-[#9FD6B9] text-[10px] font-bold">${escapeHtml(p.sdg)}</span>
    </div>
    <p class="font-tamil text-xl sm:text-2xl font-bold text-forestDeep dark:text-cream leading-relaxed pt-2">
      «${escapeHtml(p.ta)}»
    </p>
    <p class="text-sm italic text-goldWarm dark:text-[#E5C158]">
      ${escapeHtml(p.translit)}
    </p>
    <div class="rounded-2xl bg-parchment dark:bg-forestNight border border-museumBorder dark:border-forestBorder p-4">
      <span class="block text-[10px] font-bold uppercase tracking-widest text-emeraldLeaf dark:text-[#8CD1AC] mb-1">English Meaning</span>
      <p class="font-serif text-base sm:text-lg text-charcoal dark:text-cream">“${escapeHtml(p.en)}”</p>
    </div>
  `;
}

function copyCurrentProvSpotlight() {
  if (currentSpotlightId) copyProverb(currentSpotlightId);
}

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
// Boot
// ----------------------------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  loadSavedState();
  if (typeof PROVERB_CHAPTERS === 'undefined' || typeof PROVERBS_LIST === 'undefined') return;

  updateProverbTelemetry();
  renderProverbPills();
  renderProverbs();

  const rail = document.getElementById('provPillsContainer');
  if (rail) {
    rail.addEventListener('scroll', updateProvArrows, { passive: true });
    rail.addEventListener('scrollend', updateProvArrows, { passive: true });
    window.addEventListener('resize', updateProvArrows);
    updateProvArrows();
  }

  const modal = document.getElementById('provSpotlightModal');
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target.id === 'provSpotlightModal') closeProvSpotlight();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeProvSpotlight();
  });
});
