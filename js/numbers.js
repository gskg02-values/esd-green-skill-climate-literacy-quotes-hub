// ============================================================================
// THINK GREEN, THEN SKILL GREEN — PLANET IN ONE NUMBER ENGINE (js/numbers.js)
// Reads NUMBER_THEMES & NUMBER_CARDS from js/numbers-data.js
// Shares localStorage theme & language preferences with index.html & proverbs.html
// ============================================================================

const STORAGE_KEYS = {
  THEME: 'tgtsg_theme_v1',
  LANG: 'tgtsg_lang_v1'
};

let activeTheme = 'OCEAN';
let currentSpotlightId = null;
let toastTimeout = null;

// ----------------------------------------------------------------------------
// Shared Theme & Language Sync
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
  } catch (err) {
    console.warn('Storage unavailable:', err);
  }
  syncThemeIcons();
}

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
    const labels = { both: 'Bilingual View', ta: 'தமிழ் மட்டும் (Tamil View)', en: 'English View' };
    showToast(labels[mode]);
  }
}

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
// Helpers
// ----------------------------------------------------------------------------
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getThemeCardCount(themeId) {
  return NUMBER_CARDS.filter(c => c.theme === themeId).length;
}

// ----------------------------------------------------------------------------
// Telemetry Header Update
// ----------------------------------------------------------------------------
function updateNumbersTelemetry() {
  const liveCards = NUMBER_CARDS.length;
  const targetCards = NUMBER_THEMES.length * 7;
  const liveThemes = new Set(NUMBER_CARDS.map(c => c.theme)).size;

  const liveEl = document.getElementById('numLiveCount');
  const targetEl = document.getElementById('numTargetCount');
  const themesEl = document.getElementById('numLiveThemes');
  if (liveEl) liveEl.textContent = liveCards;
  if (targetEl) targetEl.textContent = targetCards;
  if (themesEl) themesEl.textContent = `${liveThemes} / ${NUMBER_THEMES.length}`;
}

// ----------------------------------------------------------------------------
// Theme Pill Rail + Left/Right Arrows
// ----------------------------------------------------------------------------
function renderThemePills() {
  const container = document.getElementById('themePillsContainer');
  if (!container) return;

  container.innerHTML = NUMBER_THEMES.map(t => {
    const count = getThemeCardCount(t.id);
    const isActive = activeTheme === t.id;
    const isLive = count > 0;

    const baseClasses = isActive
      ? 'bg-forestDeep text-cream dark:bg-emeraldLeaf border-forestDeep dark:border-emeraldLeaf shadow-sm'
      : 'bg-cream dark:bg-forestSurface text-forestDeep dark:text-cream border-museumBorder dark:border-forestBorder hover:border-emeraldLeaf';

    const badge = isLive
      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-goldWarm text-forestDeep' : 'bg-sageMist dark:bg-forestMid text-emeraldLeaf dark:text-[#9FD6B9]'}">${count} live</span>`
      : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${isActive ? 'bg-white/20 text-cream' : 'bg-sand dark:bg-forestNight text-slateInk dark:text-[#8CA396]'}">Soon</span>`;

    return `
      <button
        type="button"
        data-theme-pill="${t.id}"
        onclick="selectTheme('${t.id}')"
        class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-2xl border text-xs font-semibold transition-all ${baseClasses}"
      >
        <span class="whitespace-nowrap">${escapeHtml(t.titlePrefix)} ${escapeHtml(t.titleAccent)}</span>
        ${badge}
      </button>
    `;
  }).join('');

  requestAnimationFrame(updateThemeArrows);
}

function scrollThemeRail(direction) {
  const container = document.getElementById('themePillsContainer');
  if (!container) return;
  const amount = Math.max(240, Math.floor(container.clientWidth * 0.65));
  container.scrollBy({ left: direction * amount, behavior: 'smooth' });
  setTimeout(updateThemeArrows, 150);
  setTimeout(updateThemeArrows, 420);
}

function updateThemeArrows() {
  const container = document.getElementById('themePillsContainer');
  const leftBtn = document.getElementById('themeScrollLeft');
  const rightBtn = document.getElementById('themeScrollRight');
  if (!container || !leftBtn || !rightBtn) return;
  const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
  leftBtn.disabled = container.scrollLeft <= 4;
  rightBtn.disabled = container.scrollLeft >= maxScroll - 4;
}

function selectTheme(themeId) {
  activeTheme = themeId;
  renderThemePills();
  renderBentoRoom();
  const container = document.getElementById('themePillsContainer');
  if (container) {
    const activeBtn = container.querySelector(`[data-theme-pill="${themeId}"]`);
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
    setTimeout(updateThemeArrows, 380);
  }
}

// ----------------------------------------------------------------------------
// Dynamic Balanced Bento Grid Renderer (No Oversized Empty Cards)
// 7 Cards -> Row 1: 3+3 (balanced pair), Row 2: 2+2+2, Row 3: 3+3
// Scales cleanly for any future card count (3, 4, 5, 6, 7, 8, 9+)
// ----------------------------------------------------------------------------
function getBentoSpanClass(index, total) {
  if (total === 1) return 'lg:col-span-6';
  if (total === 2 || total === 4) return 'lg:col-span-3';
  if (total === 7) {
    if (index < 2) return 'lg:col-span-3';
    if (index < 5) return 'lg:col-span-2';
    return 'lg:col-span-3';
  }
  if (total % 3 === 0) return 'lg:col-span-2';
  if (total % 3 === 2 && index >= total - 2) return 'lg:col-span-3';
  if (total % 3 === 1 && (index < 2 || index >= total - 2)) return 'lg:col-span-3';
  return 'lg:col-span-2';
}

function renderBentoRoom() {
  const headerEl = document.getElementById('bentoThemeHeader');
  const gridEl = document.getElementById('bentoNumbersGrid');
  if (!headerEl || !gridEl) return;

  const theme = NUMBER_THEMES.find(t => t.id === activeTheme) || NUMBER_THEMES[0];
  const cards = NUMBER_CARDS.filter(c => c.theme === theme.id);

  // Render centered dramatic header ("OCEAN IN ONE NUMBER")
  headerEl.innerHTML = `
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream dark:bg-forestSurface border border-museumBorder dark:border-forestBorder text-[11px] font-bold uppercase tracking-widest text-emeraldLeaf dark:text-[#8CD1AC] mb-3">
      <span>${escapeHtml(theme.sdg)}</span>
      <span>·</span>
      <span>${cards.length} of 7 Statistics Live</span>
    </div>
    <h2 class="lang-en font-sans text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-forestDeep dark:text-cream">
      ${escapeHtml(theme.titlePrefix)} <span class="text-goldWarm dark:text-[#E8C252]">${escapeHtml(theme.titleAccent)}</span>
    </h2>
    <p class="lang-ta font-tamil text-xl sm:text-2xl font-bold text-emeraldLeaf dark:text-[#8CD1AC] mt-2">
      ${escapeHtml(theme.titleTa)}
    </p>
    <p class="lang-en text-sm sm:text-base text-slateInk dark:text-[#B8C9BF] max-w-2xl mx-auto mt-2">
      ${escapeHtml(theme.subtitleEn)}
    </p>
    <p class="lang-ta font-tamil text-xs sm:text-sm text-slateInk/90 dark:text-[#9AB3A6] max-w-2xl mx-auto mt-1">
      ${escapeHtml(theme.subtitleTa)}
    </p>
  `;

  if (cards.length === 0) {
    gridEl.innerHTML = `
      <div class="lg:col-span-6 rounded-3xl bg-cream dark:bg-forestSurface border border-dashed border-goldWarm/70 p-8 sm:p-12 text-center space-y-4 shadow-museum">
        <span class="inline-block px-3.5 py-1 rounded-full bg-goldSoft dark:bg-goldWarm/15 text-goldWarm text-xs font-bold uppercase tracking-wider">
          Theme Ready for Data · js/numbers-data.js
        </span>
        <h3 class="font-serif text-2xl sm:text-3xl font-bold text-forestDeep dark:text-cream">
          ${escapeHtml(theme.titlePrefix)} ${escapeHtml(theme.titleAccent)}
        </h3>
        <p class="font-tamil text-base text-emeraldLeaf dark:text-[#8CD1AC] font-semibold">
          ${escapeHtml(theme.titleTa)}
        </p>
        <p class="text-sm text-slateInk dark:text-[#C5D5CC] max-w-xl mx-auto leading-relaxed">
          This shelf is ready for <strong>7 eye-opening bilingual statistics</strong>. Adding 7 entries with <code class="px-1.5 py-0.5 rounded bg-sand dark:bg-forestNight">theme: "${escapeHtml(theme.id)}"</code> inside <code class="px-1.5 py-0.5 rounded bg-sand dark:bg-forestNight">js/numbers-data.js</code> will render the full Bento grid automatically.
        </p>
        <div class="pt-2 flex flex-wrap justify-center gap-3">
          <button type="button" onclick="selectTheme('OCEAN')" class="px-5 py-2.5 rounded-xl bg-forestDeep dark:bg-emeraldLeaf text-cream text-xs font-semibold hover:bg-emeraldLeaf transition-colors">
            ← Explore Live Ocean Shelf (7 Cards)
          </button>
          <a href="index.html#archive" class="px-5 py-2.5 rounded-xl bg-sand dark:bg-forestNight text-forestDeep dark:text-cream text-xs font-semibold hover:bg-museumBorder transition-colors">
            Read ${escapeHtml(theme.relatedChapterLabel)} →
          </a>
        </div>
      </div>
    `;
    return;
  }

  gridEl.innerHTML = cards.map((card, idx) => {
    const spanClass = getBentoSpanClass(idx, cards.length);
    return `
      <article class="number-card ${spanClass} rounded-3xl border p-6 sm:p-7 flex flex-col gap-4">
        <!-- Number & Header Block -->
        <div class="space-y-3">
          <div class="flex items-start justify-between gap-3">
            <div class="stat-figure text-4xl sm:text-5xl font-extrabold">
              ${escapeHtml(card.stat)}
            </div>
            <span class="num-sdg-badge px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide shrink-0">
              ${escapeHtml(card.sdg)}
            </span>
          </div>

          <div class="space-y-1">
            <h3 class="lang-en num-title-en font-sans text-lg sm:text-xl font-bold leading-snug">
              ${escapeHtml(card.titleEn)}
            </h3>
            <p class="lang-ta num-title-ta font-tamil text-sm sm:text-base font-bold leading-snug">
              ${escapeHtml(card.titleTa)}
            </p>
          </div>
        </div>

        <!-- Subtle Gold Divider Below Number & Header for Breathing Space -->
        <div class="number-header-divider" aria-hidden="true"></div>

        <!-- Punchy 1-Line Hook -->
        <div class="space-y-1.5">
          <p class="lang-en num-hook-en text-sm font-semibold leading-snug">
            ${escapeHtml(card.hookEn)}
          </p>
          <p class="lang-ta num-hook-ta font-tamil text-xs sm:text-[13px] font-medium leading-relaxed">
            ${escapeHtml(card.hookTa)}
          </p>
        </div>

        <!-- Deeper Revelation + Action Footer -->
        <div class="num-detail-wrap pt-4 space-y-4">
          <div class="num-detail-text space-y-2 text-xs sm:text-[13px] leading-relaxed">
            <p class="lang-en">${escapeHtml(card.detailEn)}</p>
            <p class="lang-ta font-tamil">${escapeHtml(card.detailTa)}</p>
          </div>

          <div class="no-print flex flex-wrap items-center justify-between gap-2 pt-1">
            <a href="index.html#archive" class="inline-flex items-center gap-1 text-[11px] font-bold text-[#E8C252] hover:underline">
              <span>Linked: ${escapeHtml(card.chapter)}</span>
              <span>→</span>
            </a>
            <button
              type="button"
              id="copyNum-${card.id}"
              onclick="copyNumberCard('${card.id}')"
              class="num-copy-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-colors"
            >
              <span>Copy Stat</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ----------------------------------------------------------------------------
// Copy & Random Wake-Up Spotlight
// ----------------------------------------------------------------------------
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

function formatNumberShare(card) {
  return [
    `[${card.stat} — ${card.titleEn} | ${card.titleTa}]`,
    `${card.hookEn}`,
    `${card.hookTa}`,
    ``,
    `${card.detailEn}`,
    `— Think Green, Then Skill Green (Planet in One Number · ${card.sdg})`
  ].join('\n');
}

function copyNumberCard(cardId) {
  const card = NUMBER_CARDS.find(c => c.id === cardId);
  if (!card) return;
  copyToClipboard(formatNumberShare(card));
  const btn = document.getElementById(`copyNum-${cardId}`);
  if (btn) {
    const orig = btn.innerHTML;
    btn.innerHTML = `<span class="text-emeraldLeaf dark:text-[#8CD1AC] font-bold">✓ Copied!</span>`;
    setTimeout(() => { btn.innerHTML = orig; }, 1500);
  }
  showToast(`Copied ${card.stat} (${card.titleEn})`);
}

function openNumberSpotlight() {
  const modal = document.getElementById('numberSpotlightModal');
  if (!modal || NUMBER_CARDS.length === 0) return;
  pickRandomNumber();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeNumberSpotlight() {
  const modal = document.getElementById('numberSpotlightModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

function pickRandomNumber() {
  if (NUMBER_CARDS.length === 0) return;
  let c = NUMBER_CARDS[Math.floor(Math.random() * NUMBER_CARDS.length)];
  if (NUMBER_CARDS.length > 1 && c.id === currentSpotlightId) {
    const idx = (NUMBER_CARDS.findIndex(x => x.id === currentSpotlightId) + 1) % NUMBER_CARDS.length;
    c = NUMBER_CARDS[idx];
  }
  currentSpotlightId = c.id;
  const body = document.getElementById('spotlightBody');
  body.innerHTML = `
    <div class="stat-figure text-5xl sm:text-6xl font-extrabold text-goldWarm dark:text-[#E8C252]">${escapeHtml(c.stat)}</div>
    <div class="space-y-1">
      <h3 class="font-sans text-xl sm:text-2xl font-bold text-forestDeep dark:text-cream">${escapeHtml(c.titleEn)}</h3>
      <p class="font-tamil text-base font-bold text-emeraldLeaf dark:text-[#95D5B2]">${escapeHtml(c.titleTa)}</p>
    </div>
    <p class="text-sm sm:text-base font-semibold text-charcoal dark:text-[#E2EFE8]">${escapeHtml(c.hookEn)}</p>
    <p class="font-tamil text-sm text-slateInk dark:text-[#B9CEC2]">${escapeHtml(c.hookTa)}</p>
    <div class="pt-3 border-t border-museumBorder dark:border-forestBorder space-y-2 text-xs sm:text-sm text-slateInk dark:text-[#A9BEB2] leading-relaxed">
      <p>${escapeHtml(c.detailEn)}</p>
      <p class="font-tamil">${escapeHtml(c.detailTa)}</p>
    </div>
  `;
}

function copyCurrentSpotlight() {
  if (currentSpotlightId) copyNumberCard(currentSpotlightId);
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
  if (typeof NUMBER_THEMES === 'undefined' || typeof NUMBER_CARDS === 'undefined') return;

  updateNumbersTelemetry();
  renderThemePills();
  renderBentoRoom();

  const rail = document.getElementById('themePillsContainer');
  if (rail) {
    rail.addEventListener('scroll', updateThemeArrows, { passive: true });
    rail.addEventListener('scrollend', updateThemeArrows, { passive: true });
    window.addEventListener('resize', updateThemeArrows);
    updateThemeArrows();
  }

  const modal = document.getElementById('numberSpotlightModal');
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target.id === 'numberSpotlightModal') closeNumberSpotlight();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeNumberSpotlight();
  });
});
