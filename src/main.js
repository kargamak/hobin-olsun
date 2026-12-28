import { inject, track } from '@vercel/analytics';
import { initClarityConsent } from './clarity.js';
import { HOBBIES } from './data/hobbies.js';
import { evaluateHobbyRecommendations, getMissingPriorityAnswers } from './scoringEngine.js';
import {
  APP_META, TEST_MODES, BUDGET_TIERS, CATEGORIES, LOCATION_OPTIONS,
  DIFFICULTY_LABELS, LEARNING_CURVE_LABELS, MESS_LABELS, NOISE_LABELS,
  SOCIAL_LABELS, MATCH_THRESHOLDS, TIME_SIMULATOR_CONFIG, formatTL,
  formatBudgetRange, getBudgetTier, getTestModeSummary, calculateTimeSimulator,
} from './config/appConfig.js';
import { getIcon } from './icons.js';

const $ = id => document.getElementById(id);
const $$ = selector => [...document.querySelectorAll(selector)];
const tr = value => String(value ?? '').trim().toLocaleLowerCase('tr-TR');
const number = value => Number(value).toLocaleString('tr-TR', { maximumFractionDigits: 2 });
const list = value => Array.isArray(value) ? value : value == null || value === '' ? [] : [value];
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const e = escapeHtml;
const text = (id, value) => { $(id).textContent = value ?? ''; };
const html = (id, value) => { $(id).innerHTML = value; };
const on = (id, event, listener) => $(id).addEventListener(event, listener);
const show = (el, visible) => {
  el.hidden = !visible;
  el.classList.toggle('hidden', !visible);
  el.classList.toggle('is-hidden', !visible);
};
const label = (record, fallback = '') => typeof record === 'string' ? record :
  record?.label ?? record?.nameTr ?? record?.name ?? record?.title ?? fallback;
const entries = collection => Array.isArray(collection)
  ? collection.map(value => [value?.id ?? value?.value ?? value?.key ?? value, value])
  : Object.entries(collection ?? {});
const lookup = (collection, id) => Array.isArray(collection)
  ? entries(collection).find(([key]) => String(key) === String(id))?.[1]
  : collection?.[id];
const getCategory = id => lookup(CATEGORIES, id);
const categoryList = entries(CATEGORIES);
const getLocation = id => lookup(LOCATION_OPTIONS, id);
const locationList = entries(LOCATION_OPTIONS);
const categoryName = h => label(getCategory(h.category), h.categoryNameTr || h.category);
const locationName = h => list(h.environment?.location).map(id => label(getLocation(id), id)).join(', ');
const hobbiesById = new Map(HOBBIES.map(h => [String(h.id), h]));
const distinct = values => [...new Set(values.flat().filter(v => v != null && v !== ''))];
const bullets = (values, tag = 'ul') => `<${tag}>${list(values).map(v => `<li>${e(v)}</li>`).join('')}</${tag}>`;
const section = (title, body) => `<section><h3>${e(title)}</h3>${body}</section>`;
const row = (title, value) => `<p><strong>${e(title)}</strong> ${e(value)}</p>`;
const icon = (name, size = 18) => getIcon(name, '', size) || '';
const scrollBehavior = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
const announce = msg => { const el = $('live-status'); if (el) { el.textContent = ''; requestAnimationFrame(() => { el.textContent = msg; }); } };
const TR_MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const formatVerifiedDate = ym => {
  const m = /^(\d{4})-(\d{2})$/.exec(String(ym ?? ''));
  return m ? `${TR_MONTHS[Number(m[2]) - 1] ?? m[2]} ${m[1]}` : (ym || 'Tarih belirtilmedi');
};
const DRAFT_KEY = 'hobin-olsun.v6.draft';
function readDraft() {
  try { const v = JSON.parse(sessionStorage.getItem(DRAFT_KEY)); return v && typeof v === 'object' && !Array.isArray(v) ? v : null; }
  catch { return null; }
}
function saveDraft(value) {
  try {
    if (value) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(value));
    else sessionStorage.removeItem(DRAFT_KEY);
  } catch { /* ignore */ }
}
const safeUrl = (value, local = false) => {
  if (!value) return '';
  try {
    const url = new URL(value, local ? document.baseURI : undefined);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
};

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(`hobin-olsun.v5.${key}`)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(`hobin-olsun.v5.${key}`, JSON.stringify(value)); }
  catch { /* Depolama kapalıyken oturum bellekte sürer. */ }
}

const modes = ['quick', 'balanced', 'detailed'];
const modeNames = { quick: 'Hızlı', balanced: 'Dengeli', detailed: 'Detaylı' };
const modeName = mode => label(lookup(TEST_MODES, mode), modeNames[mode]);
const step = (mode, key, title, choices, options = {}) => ({
  mode, key, title, choices,
  type: options.type ?? 'choice',
  range: options.range ?? null,
  multi: Boolean(options.multi),
  maxSelect: options.maxSelect ?? null,
});
const isExclusiveChoice = value => value === 'any' || value === 'flexible';
function formatWeeklyRange(val, max) {
  const count = HOBBIES.filter(h => (h.time_commitment?.min_hours_weekly ?? 0) <= val).length;
  return {
    label: val >= max ? `${max}+ saat / hafta` : `En fazla ${val} saat / hafta`,
    meta: count === HOBBIES.length ? `Tüm ${count} hobi bu süreye uyuyor` : `${count} hobi bu süreye uyuyor`,
  };
}
const ALL_WIZARD_STEPS = [
  // Quick (8 core questions)
  step('quick', 'interest', 'Bir hobiden en çok ne bekliyorsun?', [
    { value: 'craft_making', label: 'Elimle somut bir şey üretmek' },
    { value: 'mental_focus', label: 'Zihnimi zorlamak ve odaklanmak' },
    { value: 'physical_movement', label: 'Bedenimi hareket ettirmek' },
    { value: 'digital_creative', label: 'Dijital dünyada üretmek' },
    { value: 'collecting_curation', label: 'Keşfetmek, tatmak ve biriktirmek' },
    { value: 'any', label: 'Henüz bilmiyorum, her alana açığım' },
  ], { multi: true }),
  step('quick', 'budgetLimit', 'Başlangıçta ne kadar bütçe ayırabilirsin?', [
    { value: 'zero', label: 'Ücretsiz (0 TL)' },
    { value: 'low', label: '800 TL’ye kadar' },
    { value: 'medium', label: '2.500 TL’ye kadar' },
    { value: 'flexible', label: 'Esnek (bütçe kısıtı yok)' },
  ]),
  step('quick', 'weeklyHours', 'Haftada ortalama kaç saat ayırabilirsin?', [], {
    type: 'range',
    range: { min: 1, max: 6, step: 1, defaultValue: 3 },
  }),
  step('quick', 'screenAttitude', 'Ekran kullanımına nasıl bakıyorsun?', [
    { value: 'no_screen', label: 'Sıfır ekran (analog ve dokunsal)' },
    { value: 'screen_preferred', label: 'Ekran başında dijital üretim' },
    { value: 'flexible', label: 'Fark etmez, ikisine de açığım' },
  ]),
  step('quick', 'location', 'Hobini nerede yapmak istersin?', [
    { value: 'indoor_desk', label: 'Çalışma masasında' },
    { value: 'indoor_room', label: 'Evde ayrı bir köşede / mutfakta' },
    { value: 'outdoor', label: 'Açık havada ve doğada' },
    { value: 'specialized_venue', label: 'Özel salon veya atölyede' },
    { value: 'any', label: 'Fark etmez, esneğim' },
  ], { multi: true }),
  step('quick', 'physicalIntensity', 'Nasıl bir fiziksel aktivite seviyesi arıyorsun?', [
    { value: 'sedentary', label: 'Dingin / hareketsiz (masa başı)' },
    { value: 'light', label: 'Hafif ve dengeli hareket' },
    { value: 'active', label: 'Yüksek tempolu ve terleten aktivite' },
    { value: 'flexible', label: 'Fark etmez, esneğim' },
  ], { multi: true }),
  step('quick', 'messTolerance', 'Dağınıklık ve temizlik toleransın nedir?', [
    { value: 'clean', label: 'Sıfır dağınıklık, temiz kalsın' },
    { value: 'moderate', label: 'Makul, kolay toplanabilir' },
    { value: 'heavy', label: 'Dağınıklık sorun değil' },
  ]),
  step('quick', 'noiseTolerance', 'Ortamında ses düzeyi nasıl olmalı?', [
    { value: 'silent', label: 'Çok sessiz olmalı' },
    { value: 'moderate', label: 'Hafif ses sorun değil' },
    { value: 'any', label: 'Fark etmez' },
  ]),
  // Balanced (+6 = 14)
  step('balanced', 'sessionLength', 'Tek bir oturumda ne kadar zaman ayırmak istersin?', [
    { value: 'micro', label: '15–30 dakikalık kısa seanslar' },
    { value: 'deep', label: '1–2+ saatlik derinleşme seansları' },
    { value: 'any', label: 'Fark etmez' },
  ]),
  step('balanced', 'firstWinSpeed', 'İlk somut sonucu ne kadar çabuk görmek istersin?', [
    { value: 'immediate', label: 'İlk günden somut sonuç' },
    { value: 'patient', label: 'Sabırlıyım, sürece yayılabilir' },
    { value: 'any', label: 'Fark etmez' },
  ]),
  step('balanced', 'monthlyBudget', 'Başladıktan sonra aylık ne kadar sarf gideri kabul edersin?', [
    { value: 'none', label: 'Sürekli gider istemiyorum (0 TL)' },
    { value: 'up_to_200', label: 'Aylık 200 TL’ye kadar' },
    { value: 'up_to_500', label: 'Aylık 500 TL’ye kadar' },
    { value: 'any', label: 'Fark etmez' },
  ]),
  step('balanced', 'storageFootprint', 'Ekipman için evde ne kadar yer ayırabilirsin?', [
    { value: 'pocket', label: 'Tek çekmece veya küçük çanta' },
    { value: 'box', label: 'Orta boy bir kutu / raf' },
    { value: 'dedicated', label: 'Geniş alan ayırabilirim' },
  ]),
  step('balanced', 'mentalState', 'Bu hobi sana en çok ne hissettirmeli?', [
    { value: 'zen', label: 'Zihni boşaltma ve dinginlik' },
    { value: 'challenge', label: 'Problem çözme ve meydan okuma' },
    { value: 'creative_spark', label: 'Yaratıcı kıvılcım ve estetik ifade' },
    { value: 'any', label: 'Fark etmez' },
  ], { multi: true }),
  step('balanced', 'socialStyle', 'Tek başına mı, başkalarıyla mı yapmayı seversin?', [
    { value: 'solo', label: 'Tek başıma, kendi ritmimde' },
    { value: 'social', label: 'Topluluk veya arkadaşlarla' },
    { value: 'any', label: 'Fark etmez' },
  ]),
  // Detailed (+6 = 20)
  step('detailed', 'portability', 'Hobini yanında taşımak ister misin?', [
    { value: 'portable', label: 'Taşınabilir olsun (çanta/seyahat)' },
    { value: 'fixed', label: 'Evde sabit yerde olabilir' },
    { value: 'any', label: 'Fark etmez' },
  ]),
  step('detailed', 'outputType', 'Sonunda elinde ne kalmasını istersin?', [
    { value: 'physical_object', label: 'Somut fiziksel bir eser' },
    { value: 'digital_skill', label: 'Dijital ürün veya yeni beceri' },
    { value: 'experience_curation', label: 'Deneyim, lezzet ve koleksiyon' },
    { value: 'any', label: 'Fark etmez' },
  ], { multi: true }),
  step('detailed', 'structureStyle', 'Hangi çalışma tarzı sana daha rahat gelir?', [
    { value: 'forgiving', label: 'Hata kaldıran ve serbest akış' },
    { value: 'precise', label: 'Titiz, ölçülü ve kuralcı' },
    { value: 'any', label: 'Fark etmez' },
  ]),
  step('detailed', 'sensoryPreference', 'Hangi duyunun çalışması seni daha çok çeker?', [
    { value: 'tactile', label: 'Dokunsal ve el emeği' },
    { value: 'gustatory', label: 'Tat ve koku' },
    { value: 'visual', label: 'Görsel ve tasarımsal' },
    { value: 'intellectual', label: 'Soyut mantık ve zeka' },
    { value: 'any', label: 'Fark etmez' },
  ], { multi: true }),
  step('detailed', 'pacingStyle', 'Nasıl bir öğrenme ritmi seversin?', [
    { value: 'repetitive_flow', label: 'Ritmik ve tekrara dayalı akış' },
    { value: 'dynamic_variety', label: 'Her seansta yeni senaryo' },
    { value: 'any', label: 'Fark etmez' },
  ]),
  step('detailed', 'priority', 'Senin için pazarlık dışı öncelik hangisi?', [
    { value: 'interest', label: 'İlgi alanım ve motivasyonum' },
    { value: 'budget', label: 'Bütçe sınırım' },
    { value: 'no_screen', label: 'Sıfır ekran' },
    { value: 'time', label: 'Zaman ve pratiklik' },
    { value: 'location', label: 'Ortam / mekan' },
    { value: 'calm', label: 'Sessizlik ve temizlik' },
    { value: 'portability', label: 'Yanımda taşıyabilmeliyim' },
    { value: 'firstWin', label: 'Hızlı ilk sonuç (ilk gün)' },
    { value: 'any', label: 'Özel bir kırmızı çizgim yok' },
  ], { multi: true, maxSelect: 2 }),
];
const ITEMS_PER_PAGE = 18;
const RECOMMENDATIONS_PER_PAGE = 12;
let visibleCatalogLimit = ITEMS_PER_PAGE;
let visiblePrimaryLimit = RECOMMENDATIONS_PER_PAGE;
let visibleAltLimit = RECOMMENDATIONS_PER_PAGE;
const getActiveSteps = mode => ALL_WIZARD_STEPS.filter(s => modes.indexOf(s.mode) <= modes.indexOf(mode));
const validMode = mode => modes.includes(mode) ? mode : 'quick';
let selectedTestMode = validMode(read('mode', $$('.hero-mode-option.is-selected')[0]?.dataset.selectMode));
let answers = read('answers', {});
if (!answers || typeof answers !== 'object' || Array.isArray(answers)) answers = {};
let draft = {};
let wizardIndex = 0;
let resultMode = null;
let activePrefs = {};
let results = null;
let currentThresholdPercent;
let catalogCategory = 'all';
let recCategory = 'all';
let currentHobby = null;
let detailSession = null;
let copyResetTimer = null;
let activeModal = null;
let lastFocusedEl = null;
let previousOverflow = '';
const favorites = new Set(list(read('favorites', [])).map(String).filter(id => hobbiesById.has(id)));
const NOISE_MAP = { ...NOISE_LABELS, moderate: NOISE_LABELS.medium ?? 'Orta sesli', loud: NOISE_LABELS.high ?? 'Yüksek sesli' };
const MESS_MAP = { ...MESS_LABELS, clean: MESS_LABELS.low ?? 'Az dağınıklık', moderate: MESS_LABELS.medium ?? 'Biraz toparlama', dust_chemical_heavy: MESS_LABELS.high ?? 'Temizlik gerektirir', heavy: MESS_LABELS.high ?? 'Temizlik gerektirir' };
const SOCIAL_MAP = { ...SOCIAL_LABELS, hybrid: SOCIAL_LABELS.flexible ?? 'Tek başına veya birlikte', social: SOCIAL_LABELS.group ?? 'Birlikte' };
const RESOURCE_TYPE_LABELS = {
  reference: 'Başvuru kaynağı',
  article: 'Makale',
  video: 'Video',
  guide: 'Rehber',
  youtube_search: 'YouTube araması',
  video_search: 'Video araması',
};
const safeAccentColor = color => (typeof color === 'string' && CSS.supports('background-color', color) && !/[;"'<>]/.test(color) ? color : '');
function trackDetailEvent(name, props = {}) {
  try { track(name, props); } catch { /* analytics engellenmiş olabilir */ }
  if (typeof window.clarity === 'function') {
    try { window.clarity('event', name); } catch { /* ignore */ }
  }
}

function modeNote(mode, detailed = false) {
  const count = getActiveSteps(mode).length;
  const summary = getTestModeSummary(mode, count);
  const desc = typeof summary === 'string' ? summary : summary?.description ?? summary?.note ?? '';
  if (!detailed) return desc || `${modeName(mode)} · ${count} soru`;
  const dur = summary?.duration ? ` · ${summary.duration}` : '';
  return `${modeName(mode)} (${count} soru${dur})${desc ? ` — ${desc}` : ''}`;
}
function selectMode(mode) {
  selectedTestMode = validMode(mode);
  save('mode', selectedTestMode);
  for (const el of $$('.hero-mode-option[data-select-mode]')) {
    const pressed = el.dataset.selectMode === selectedTestMode;
    el.classList.toggle('is-selected', pressed);
    el.setAttribute('aria-pressed', String(pressed));
  }
  text('hero-mode-note', modeNote(selectedTestMode));
}
function menu(open) {
  $('mobile-menu-btn').setAttribute('aria-expanded', String(open));
  $('nav-menu').classList.toggle('is-open', open);
}
function closeModal(method = 'programmatic') {
  if (!activeModal) return;
  const modal = activeModal;
  activeModal = null;
  if (modal.id === 'detail-modal' && detailSession) {
    clearTimeout(copyResetTimer);
    copyResetTimer = null;
    trackDetailEvent('detail_close', {
      hobbyId: detailSession.hobbyId,
      method,
      uniqueTabsCount: detailSession.visitedTabs.size,
      durationMs: Date.now() - detailSession.openedAt,
      didAct: detailSession.didAct,
    });
    detailSession = null;
  }
  if (modal instanceof HTMLDialogElement && modal.open) modal.close();
  modal.classList.remove('is-open', 'active', 'is-active');
  show(modal, false);
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = previousOverflow;
  if (lastFocusedEl?.isConnected) lastFocusedEl.focus({ preventScroll: true });
  lastFocusedEl = null;
}
function openModal(id, focusId, opener) {
  if (activeModal) closeModal();
  lastFocusedEl = opener ?? document.activeElement;
  menu(false);
  activeModal = $(id);
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  show(activeModal, true);
  activeModal.classList.add('is-open', 'active', 'is-active');
  activeModal.setAttribute('aria-hidden', 'false');
  activeModal.setAttribute('aria-modal', 'true');
  activeModal.setAttribute('role', 'dialog');
  if (activeModal instanceof HTMLDialogElement && !activeModal.open) activeModal.showModal();
  $(focusId).focus();
}
function renderWizard(focusHeading = false) {
  const steps = getActiveSteps(selectedTestMode);
  const pickMode = wizardIndex < 0;
  const current = steps[wizardIndex];
  text('wizard-step-label', pickMode ? 'Test modunu seç' : `${modeName(selectedTestMode)} · ${wizardIndex + 1} / ${steps.length}`);
  const percent = pickMode ? 0 : Math.round((wizardIndex + 1) * 100 / steps.length);
  $('wizard-progress-bar').style.width = `${percent}%`;
  $('wizard-progress-bar').setAttribute('aria-valuenow', String(percent));
  $('wizard-prev-btn').disabled = pickMode;
  $('wizard-next-btn').disabled = false;
  text('wizard-prev-btn', wizardIndex === 0 ? 'Modu değiştir' : 'Geri');
  text('wizard-next-btn', pickMode ? 'Teste başla' : wizardIndex === steps.length - 1 ? 'Önerilerimi gör' : 'Devam et');
  if (pickMode) {
    html('wizard-step-content', `<h2 tabindex="-1">Nasıl bir test istersin?</h2>${modes.map(mode =>
      `<button type="button" class="wizard-option${mode === selectedTestMode ? ' is-selected' : ''}" data-wizard-mode="${mode}" aria-pressed="${mode === selectedTestMode}">${e(modeNote(mode, true))}</button>`).join('')}`);
    if (focusHeading) $('wizard-step-content').querySelector('h2')?.focus({ preventScroll: true });
    return;
  }
  if (current.type === 'range') {
    const { min, max, step: stepVal, defaultValue } = current.range;
    const isAny = draft[current.key] === 'any';
    const rawVal = Number(draft[current.key]);
    const val = Number.isFinite(rawVal) && rawVal >= min ? Math.min(max, rawVal) : defaultValue;
    const info = draft[current.key] == null
      ? { label: 'Süre seçilmedi', meta: 'Süre belirtmezsen bu ölçüt puanını etkilemez.' }
      : isAny
        ? { label: 'Süre kısıtı yok', meta: 'Tüm hobiler süre açısından uygun.' }
        : formatWeeklyRange(val, max);
    html('wizard-step-content', `<h2 tabindex="-1">${e(current.title)}</h2>
      <p class="wizard-hint">Süreni aşan hobiler puan kaybeder. Aşım %25’i geçerse hobi yalnızca alternatif olabilir.</p>
      <div class="wizard-range-card">
        <output id="wizard-range-output" for="wizard-range-input">${e(info.label)}</output>
        <p class="wizard-range-meta" id="wizard-range-meta">${e(info.meta)}</p>
        <input type="range" id="wizard-range-input" min="${min}" max="${max}" step="${stepVal}" value="${val}" aria-label="${e(current.title)}" aria-valuetext="${e(info.label)}">
        <div class="range-ends" aria-hidden="true"><span>1 saat</span><span>3–4 saat</span><span>6+ saat</span></div>
        <button type="button" class="wizard-range-any-btn${isAny ? ' is-selected' : ''}" data-range-any aria-pressed="${isAny}">Süre kısıtım yok (Fark etmez)</button>
      </div>`);
    if (focusHeading) $('wizard-step-content').querySelector('h2')?.focus({ preventScroll: true });
    return;
  }
  const choices = current.choices;
  const currentValues = list(draft[current.key]).map(String);
  const nonExclusiveChoices = choices.filter(c => !isExclusiveChoice(c.value));
  const selectedNonExclusive = currentValues.filter(v => !isExclusiveChoice(v));
  const limitReached = Boolean(current.multi && current.maxSelect && selectedNonExclusive.length >= current.maxSelect);
  const missing = current.key === 'priority' ? getMissingPriorityAnswers(draft) : {};
  let hint = '';
  if (current.key === 'priority') {
    const invalid = selectedNonExclusive.some(value => missing[value]);
    $('wizard-next-btn').disabled = invalid;
    hint = invalid
      ? 'Devam etmek için eksik cevabı tamamla veya ilgili kırmızı çizgiyi kaldır.'
      : `Bu sınırlara uymayan hobiler iki listeden de elenir · En fazla ${current.maxSelect} seçebilirsin${selectedNonExclusive.length ? ` (${selectedNonExclusive.length}/${current.maxSelect})` : ''}`;
  } else if (current.multi) {
    if (current.maxSelect) {
      hint = `En fazla ${current.maxSelect} seçenek işaretleyebilirsin${selectedNonExclusive.length ? ` · ${selectedNonExclusive.length}/${current.maxSelect} seçildi` : ''}`;
    } else {
      const allSelected = nonExclusiveChoices.length > 0 && selectedNonExclusive.length >= nonExclusiveChoices.length;
      hint = `Birden fazla seçebilirsin${allSelected ? ' · Tümü seçili (fark etmez gibi değerlendirilir)' : selectedNonExclusive.length ? ` · ${selectedNonExclusive.length} seçildi` : ''}`;
    }
  }
  html('wizard-step-content', `<h2 tabindex="-1">${e(current.title)}</h2>${hint ? `<p class="wizard-hint">${e(hint)}</p>` : ''}
    <div class="wizard-options">${choices.map((choice, i) => {
      const selected = currentValues.includes(String(choice.value));
      const exclusive = isExclusiveChoice(choice.value);
      const requirement = missing[choice.value];
      const disabled = !selected && !exclusive && (limitReached || Boolean(requirement));
      const classes = ['wizard-option'];
      if (current.multi) classes.push('is-multi');
      if (exclusive) classes.push('is-exclusive');
      if (selected) classes.push('is-selected');
      if (disabled) classes.push('is-limit-reached');
      const check = `<span class="option-check${!current.multi ? ' is-single' : ''}" aria-hidden="true">${selected ? '✓' : ''}</span>`;
      return `<button type="button" class="${classes.join(' ')}" data-choice="${i}" aria-pressed="${selected}"${disabled ? ' disabled' : ''}>${check}<span>${e(choice.label)}${requirement ? `<br><small>${e(requirement)}</small>` : ''}</span></button>`;
    }).join('')}</div>`);
  if (focusHeading) $('wizard-step-content').querySelector('h2')?.focus({ preventScroll: true });
}
function startWizard(mode = selectedTestMode) {
  selectMode(mode);
  const savedDraft = readDraft();
  draft = { ...(savedDraft ?? answers) };
  wizardIndex = 0;
  renderWizard(false);
  openModal('wizard-modal', 'close-wizard-btn');
}
function finishWizard() {
  answers = { ...draft };
  save('answers', answers);
  saveDraft(null);
  resultMode = selectedTestMode;
  activePrefs = Object.fromEntries(getActiveSteps(resultMode)
    .filter(s => answers[s.key] !== undefined)
    .map(s => [s.key, answers[s.key]]));
  recCategory = 'all';
  closeModal();
  evaluate();
  $('recommendations-section').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
}

function getFilteredHobbies() {
  const query = tr($('hobby-search-input').value);
  const budget = $('budget-filter-select').value;
  const location = $('location-filter-select').value;
  return HOBBIES.filter(h => {
    if (catalogCategory === 'favorites' && !favorites.has(String(h.id))) return false;
    if (!['all', 'favorites'].includes(catalogCategory) && String(h.category) !== catalogCategory) return false;
    const tier = getBudgetTier(h.budget.initial_setup_min);
    if (budget !== 'all' && String(tier?.id ?? tier?.key ?? tier) !== budget) return false;
    if (location !== 'all' && !list(h.environment.location).map(String).includes(location)) return false;
    return !query || tr([h.name, h.shortDescription, categoryName(h), ...list(h.tags),
      ...list(h.starter_kit).map(k => k.item), ...list(h.first_try_guide?.materials_needed)].join(' ')).includes(query);
  });
}
function chip(id, name, count, current) {
  return `<button type="button" class="filter-chip${id === current ? ' is-selected active' : ''}" data-category="${e(id)}" aria-pressed="${id === current}">${e(name)} (${e(count)})</button>`;
}
function filterBar(id, items, current, withFavorites = false) {
  html(id, chip('all', 'Tümü', items.length, current) + categoryList.map(([key, item]) =>
    chip(String(key), label(item, key), items.filter(h => String(h.category) === String(key)).length, current)).join('') +
    (withFavorites && favorites.size ? chip('favorites', 'Favorilerim', favorites.size, current) : ''));
}
function fallback(h) {
  const category = getCategory(h.category);
  const color = category?.accentColor || category?.color;
  const style = typeof color === 'string' && CSS.supports('background-color', color)
    && !/[;"'<>]/.test(color) ? ` style="background-color:${e(color)}"` : '';
  return `<div class="img-fallback"${style} aria-hidden="true">${icon(category?.icon ?? 'palette', 40)}</div>`;
}
const warnings = h => distinct([...list(h.hardViolations), ...list(h.caveats),
  ...(h.isCoreMotivationMismatch ? ['Ana motivasyonunla uyumu sınırlı.'] : [])]);
function card(h, rank, alternative = false) {
  const recommended = rank != null;
  const fav = favorites.has(String(h.id));
  const src = safeUrl(h.imageUrl, true);
  const notes = warnings(h);
  return `<article class="hobby-card${recommended ? ' top-match-card' : ''}${alternative ? ' is-alternative' : ''}" data-hobby="${e(h.id)}" style="display:flex;flex-direction:column;height:100%">
    <div class="card-media">${src ? `<img src="${e(src)}" alt="${e(h.imageAlt || h.name)}" loading="lazy" width="800" height="500">` : fallback(h)}
      ${recommended ? `<span class="card-rank-badge">${alternative ? `Alt. #${rank}` : `#${rank}`}</span>` : ''}
      <button type="button" class="card-fav-btn" aria-label="${e(h.name)} için favori seçimini değiştir" aria-pressed="${fav}">${icon(fav ? 'heartFilled' : 'heart')}</button></div>
    <div class="card-body" style="display:flex;flex-direction:column;flex:1">
      <div class="card-meta-top"><span class="category-badge">${e(categoryName(h))}</span>
      ${recommended ? `<span class="match-score-pill">%${e(number(h.matchPercentage))} uyum</span>` : ''}</div>
      <h3 class="card-title">${e(h.name)}</h3><p class="card-snippet">${e(h.shortDescription)}</p>
      ${alternative ? '<strong class="alternative-badge">Alternatif</strong>' : ''}
      ${recommended ? `<div class="card-reasons"><strong>Neden sana uygun?</strong>${h.reasons?.length ? bullets(h.reasons.slice(0, 3)) : '<p>Belirgin bir uyum gerekçesi bulunamadı.</p>'}</div>` : ''}
      ${recommended && notes.length ? `<p class="card-caveat">${e(notes[0])}</p>` : ''}
      <div class="card-specs"><span>${e(formatTL(h.budget.initial_setup_min))}</span> <span>${e(h.time_commitment.min_hours_weekly)} saat/hafta</span> <span>${e(locationName(h))}</span></div>
      <div class="card-footer" style="margin-top:auto"><button type="button" class="card-detail-btn" aria-label="${e(h.name)} için detayları incele">Detayları incele</button></div>
    </div></article>`;
}
function renderCatalog() {
  if (catalogCategory === 'favorites' && !favorites.size) catalogCategory = 'all';
  filterBar('category-filter-bar', HOBBIES, catalogCategory, true);
  const items = getFilteredHobbies();
  const visible = items.slice(0, visibleCatalogLimit);
  html('hobby-grid', items.length ? visible.map(h => card(h)).join('') : '<p class="empty-state">Bu filtrelerle eşleşen hobi bulunamadı.</p>');
  $('load-more-container')?.remove();
  if (visibleCatalogLimit < items.length) {
    const remaining = items.length - visibleCatalogLimit;
    const nextBatch = Math.min(ITEMS_PER_PAGE, remaining);
    const wrap = document.createElement('div');
    wrap.id = 'load-more-container';
    wrap.className = 'load-more-wrap';
    wrap.innerHTML = `<button type="button" id="btn-load-more" class="secondary-btn">Daha fazla hobi yükle (+${nextBatch}) · Kalan: ${remaining}</button><p class="fine-print">Toplam ${items.length} hobiden ${visible.length} tanesi gösteriliyor.</p>`;
    $('hobby-grid').insertAdjacentElement('afterend', wrap);
    wrap.querySelector('#btn-load-more').addEventListener('click', () => {
      visibleCatalogLimit += ITEMS_PER_PAGE;
      renderCatalog();
    });
  }
}
function emptyMatchMessage({ activeCriteriaCount, primaryMatches, meta }) {
  if (!activeCriteriaCount) return 'Uyum puanı hesaplamak için en az bir tercih belirt.';
  if (primaryMatches.length) return 'Bu kategoride ana eşleşme bulunamadı.';
  if (meta.maxCeiling && meta.threshold > meta.maxCeiling) {
    return `Bu yanıtlarla ana öneriler en fazla %${meta.maxCeiling} alabilir. Eşiği düşürebilir veya tercihlerini ayrıntılandırabilirsin.`;
  }
  return 'Bu eşikte ana öneri bulunamadı. Eşiği düşürebilir veya tercihlerini gözden geçirebilirsin.';
}

function renderRecommendations() {
  show($('recommendations-section'), !!results);
  if (!results) return;
  const { primaryMatches, alternativeMatches, excludedCount, activeCriteriaCount } = results;
  const visible = h => recCategory === 'all' || String(h.category) === recCategory;
  const primary = primaryMatches.filter(visible);
  const alternatives = alternativeMatches.filter(visible);
  text('rec-mode-badge', modeName(resultMode));
  text('rec-heading-title', 'Sana uygun hobiler');
  text('recommendation-summary-text', activeCriteriaCount
    ? `${activeCriteriaCount} ölçüte göre ${primaryMatches.length} ana öneri ve ${alternativeMatches.length} alternatif var. ${excludedCount} hobi dışarıda kaldı.`
    : 'Henüz bir tercih seçmedin. “Fark etmez” yanıtları puanını etkilemez.');
  show($('match-threshold-slider').closest('.threshold-control'), activeCriteriaCount > 0);
  show($('rec-category-filter-bar'), primaryMatches.length + alternativeMatches.length > 0);
  filterBar('rec-category-filter-bar', [...primaryMatches, ...alternativeMatches], recCategory);
  text('primary-group-count', primary.length);
  const visiblePrimary = primary.slice(0, visiblePrimaryLimit);
  html('top-matches-grid', visiblePrimary.length ? visiblePrimary.map((h, i) => card(h, i + 1)).join('') :
    `<div class="empty-state"><p>${e(emptyMatchMessage(results))}</p><button type="button" data-revise>Tercihlerini güncelle</button></div>`);
  $('rec-load-more-container')?.remove();
  if (visiblePrimaryLimit < primary.length) {
    const remaining = primary.length - visiblePrimaryLimit;
    const nextBatch = Math.min(RECOMMENDATIONS_PER_PAGE, remaining);
    const wrap = document.createElement('div');
    wrap.id = 'rec-load-more-container';
    wrap.className = 'load-more-wrap';
    wrap.innerHTML = `<button type="button" id="btn-load-more-recs" class="secondary-btn">Daha fazla öneri gör (+${nextBatch}) · Kalan: ${remaining}</button><p class="fine-print">Toplam ${primary.length} ana eşleşmeden ${visiblePrimary.length} tanesi gösteriliyor.</p>`;
    $('top-matches-grid').insertAdjacentElement('afterend', wrap);
    wrap.querySelector('#btn-load-more-recs').addEventListener('click', () => {
      visiblePrimaryLimit += RECOMMENDATIONS_PER_PAGE;
      renderRecommendations();
    });
  }
  show($('alternative-matches-section'), alternatives.length > 0);
  const visibleAlts = alternatives.slice(0, visibleAltLimit);
  html('alternative-matches-grid', visibleAlts.map((h, i) => card(h, i + 1, true)).join(''));
  $('alt-load-more-container')?.remove();
  if (visibleAltLimit < alternatives.length) {
    const remaining = alternatives.length - visibleAltLimit;
    const nextBatch = Math.min(RECOMMENDATIONS_PER_PAGE, remaining);
    const wrap = document.createElement('div');
    wrap.id = 'alt-load-more-container';
    wrap.className = 'load-more-wrap';
    wrap.innerHTML = `<button type="button" id="btn-load-more-alts" class="secondary-btn">Daha fazla alternatif gör (+${nextBatch}) · Kalan: ${remaining}</button><p class="fine-print">Toplam ${alternatives.length} alternatiften ${visibleAlts.length} tanesi gösteriliyor.</p>`;
    $('alternative-matches-grid').insertAdjacentElement('afterend', wrap);
    wrap.querySelector('#btn-load-more-alts').addEventListener('click', () => {
      visibleAltLimit += RECOMMENDATIONS_PER_PAGE;
      renderRecommendations();
    });
  }
  show($('btn-upgrade-test'), resultMode !== modes.at(-1));
}
function evaluate() {
  visiblePrimaryLimit = RECOMMENDATIONS_PER_PAGE;
  visibleAltLimit = RECOMMENDATIONS_PER_PAGE;
  results = evaluateHobbyRecommendations(HOBBIES, activePrefs, resultMode, { threshold: currentThresholdPercent });
  renderRecommendations();
}
function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  save('favorites', [...favorites]);
  const trigger = document.activeElement;
  const article = trigger?.closest('.hobby-card');
  const grid = article?.parentElement;
  const restore = article && activeModal ? lastFocusedEl : null;
  renderCatalog();
  renderRecommendations();
  const findButton = (parent, cls) => [...(parent?.querySelectorAll('.hobby-card') ?? [])]
    .find(el => el.dataset.hobby === id)?.querySelector(cls);
  if (article) (findButton(grid, '.card-fav-btn') ?? $('hobby-search-input')).focus();
  if (restore) lastFocusedEl = findButton(grid, '.card-detail-btn') ?? $('hobby-search-input');
  if (currentHobby && activeModal === $('detail-modal')) updateDetailFavorite();
}
function updateDetailFavorite() {
  const pressed = favorites.has(String(currentHobby.id));
  const btn = $('modal-fav-btn');
  const fullLabel = pressed ? 'Favorilerden çıkar' : 'Favorilere ekle';
  const shortLabel = pressed ? 'Favoride' : 'Favorile';
  btn.setAttribute('aria-pressed', String(pressed));
  btn.setAttribute('aria-label', fullLabel);
  btn.innerHTML = `${icon(pressed ? 'heartFilled' : 'heart', 16)}<span class="fav-label-full">${fullLabel}</span><span class="fav-label-short" aria-hidden="true">${shortLabel}</span>`;
}
const mandatoryCost = h => list(h.starter_kit).reduce((sum, k) => sum + (k.is_mandatory ? Number(k.approx_cost) || 0 : 0), 0);
function renderDetailFacts(h) {
  const prep = Number(h.time_commitment?.prep_cleanup_overhead_minutes ?? 0);
  const facts = [
    NOISE_MAP[h.environment?.noise_level] || 'Ses düzeyi belirtilmedi',
    MESS_MAP[h.environment?.mess_level] || 'Dağınıklık belirtilmedi',
    SOCIAL_MAP[h.environment?.social_dynamic] || 'Sosyal düzen belirtilmedi',
    h.requires_screen ? 'Ekran gerekli' : 'Ekransız',
    prep > 0 ? `Hazırlık & temizlik: ${number(prep)} dk` : 'Hazırlık gerektirmez',
  ];
  return `<ul class="detail-facts-list">${facts.map(item => `<li>${e(item)}</li>`).join('')}</ul>`;
}
function firstTry(h) {
  const g = h.first_try_guide;
  const stepsHtml = list(g.steps).map(s => `<li>${e(s)}</li>`).join('');
  return `<div class="first-try-task-card">
      <h3>${e(g.task_title)}</h3>
      <span class="duration-pill">${icon('clock', 14)}<span>${e(number(g.duration_minutes))} dk</span></span>
    </div>
    <section class="detail-section">
      <h4>İhtiyacın olan malzemeler</h4>
      <div class="materials-needed-card"><p>${e(g.materials_needed)}</p></div>
    </section>
    ${g.home_alternative ? `<aside class="home-alt-box"><div class="home-alt-head">${icon('lightbulb', 18)}<h4>Evdeki ücretsiz alternatif</h4></div><p>${e(g.home_alternative)}</p></aside>` : ''}
    <section class="detail-section">
      <h4>Adımlar</h4>
      <ol class="step-list">${stepsHtml}</ol>
    </section>
    <div class="outcome-grid">
      <div class="outcome-card"><h4>Başarı ölçütün</h4><p>${e(g.success_criterion)}</p></div>
      <div class="outcome-card"><h4>Beklenen sonuç</h4><p>${e(g.expected_outcome)}</p></div>
    </div>
    ${g.safety_note ? `<aside class="safety-note"><div class="safety-note-head">${icon('shieldAlert', 18)}<strong>Güvenliğin için</strong></div><p>${e(g.safety_note)}</p></aside>` : ''}`;
}
function plan(h) {
  const days = list(h.seven_day_plan);
  const total = days.reduce((sum, day) => sum + Number(day.duration_minutes || 0), 0);
  const avg = Math.round(total / Math.max(1, days.length));
  return `<div class="plan-summary">
      <div><span>Haftalık toplam</span><strong>${e(number(total))} dk <small>(${e(number(total / 60))} saat)</small></strong></div>
      <div><span>Günlük ortalama</span><strong>${e(number(avg))} dk/gün</strong></div>
    </div>
    <div class="plan-days-list">${days.map(d => `<article class="plan-day">
      <div class="plan-day-head">
        <span class="plan-day-badge">${e(d.day)}. gün</span>
        <h4>${e(d.title)}</h4>
        <span class="plan-day-duration">${e(number(d.duration_minutes))} dk</span>
      </div>
      <p class="plan-day-activity">${e(d.activity)}</p>
      <p class="plan-day-goal"><strong>Hedef:</strong> ${e(d.goal)}</p>
    </article>`).join('')}</div>`;
}
function materials(h) {
  const group = required => {
    const items = list(h.starter_kit).filter(k => Boolean(k.is_mandatory) === required);
    return `<section class="detail-section material-group">
      <h4>${required ? 'Zorunlu malzemeler' : 'İsteğe bağlı malzemeler'}</h4>
      ${items.length ? `<ul class="material-list">${items.map(k => `<li class="material-item">
        <div class="material-item-info"><span class="material-item-name">${e(k.item)}</span>${k.note ? `<p class="material-item-note">${e(k.note)}</p>` : ''}</div>
        <span class="material-item-price">${e(formatTL(k.approx_cost))}</span>
      </li>`).join('')}</ul>` : '<p class="material-empty">Bu grupta malzeme yok.</p>'}
    </section>`;
  };
  return `<div class="cost-summary-grid">
      <div class="cost-summary-card"><span>Minimum zorunlu başlangıç</span><strong>${e(formatTL(mandatoryCost(h)))}</strong></div>
      <div class="cost-summary-card"><span>Aylık tahmini tekrarlayan gider</span><strong>${e(formatTL(h.budget.monthly_recurring_min))}</strong></div>
    </div>
    ${group(true)}${group(false)}
    <p class="fine-print materials-disclaimer">${e(APP_META.priceDisclaimer)} Son kontrol: ${e(formatVerifiedDate(h.budget.price_verified_at))}.</p>`;
}
function resources(h) {
  const resourceItems = list(h.learning_resources).map(r => {
    const url = safeUrl(r.url);
    const language = /^(tr|türk)/i.test(r.language) ? 'TR' : /^(en|ing)/i.test(r.language) ? 'EN' : String(r.language || '').toUpperCase();
    const typeLabel = r.is_search ? 'YouTube araması' : (RESOURCE_TYPE_LABELS[r.type] || 'Kaynak');
    const inner = `<div class="resource-card-main">
        <span class="resource-card-title">${e(r.title)}</span>
        <span class="resource-card-meta"><span>${e(typeLabel)}</span>${r.verified === false ? '<small>Bağlantı doğrulanmadı</small>' : ''}</span>
      </div>
      <div class="resource-card-side">
        ${language ? `<span class="lang-badge">${e(language)}</span>` : ''}
        ${url ? `<span class="resource-ext-icon" aria-hidden="true">${icon('externalLink', 16)}</span>` : ''}
      </div>`;
    return `<li>${url ? `<a class="resource-card" href="${e(url)}" target="_blank" rel="noopener noreferrer">${inner}</a>` : `<div class="resource-card is-static">${inner}</div>`}</li>`;
  }).join('');
  return `<section class="detail-section">
      <h4>Öğrenme kaynakları</h4>
      <ul class="resource-list">${resourceItems}</ul>
    </section>
    <section class="detail-section">
      <h4>Sık yapılan hatalar</h4>
      <ul class="mistakes-list">${list(h.common_mistakes).map(m => `<li>${e(m)}</li>`).join('')}</ul>
    </section>
    <section class="detail-section">
      <h4>Devam etmek zorlaştığında</h4>
      <div class="quit-list">${list(h.quit_reasons).map(q =>
        `<details class="quit-accordion" data-accordion-section="quit_reason"><summary><span>${e(q.reason)}</span>${icon('chevronDown', 18)}</summary><p>${e(q.solution)}</p></details>`).join('')}</div>
    </section>`;
}
function matchPanel(h) {
  const details = [...list(h.criterionDetails)].sort((a, b) => b.contributionPercent - a.contributionPercent);
  const warnItems = warnings(h);
  return `<div class="match-panel-head"><h3>%${e(number(h.matchPercentage))} uyum</h3></div>
    <section class="detail-section"><h4>Neden sana uygun?</h4>${bullets(h.reasons)}</section>
    ${warnItems.length ? `<section class="detail-section match-warnings"><h4>Dikkat etmen gerekenler</h4>${bullets(warnItems)}</section>` : ''}
    <details class="match-breakdown" data-accordion-section="match_breakdown">
      <summary><span>Kriterlerin uyumunu ve puan payını incele</span>${icon('chevronDown', 18)}</summary>
      <ul class="criterion-list">${details.map(d => {
        const fitPct = Math.round((Number(d.fit) || 0) * 100);
        const clampedFit = Math.max(0, Math.min(100, fitPct));
        const contribution = Number(d.contributionPercent) || 0;
        return `<li class="criterion-item">
          <div class="criterion-item-head"><strong>${e(d.label)}</strong><span class="criterion-fit-label">Uyum: %${e(number(fitPct))}</span></div>
          <span class="criterion-weight-share">Puan payı: %${e(number(contribution))}</span>
          <progress class="criterion-progress" max="100" value="${clampedFit}" aria-label="${e(d.label)} uyumu %${e(number(fitPct))}"></progress>
          ${row('Tercihin:', d.userChoiceLabel)}${row('Hobinin özelliği:', d.hobbyFact)}
          <p>${e(d.reason)}</p>${d.caveat ? `<p class="card-caveat">${e(d.caveat)}</p>` : ''}
        </li>`;
      }).join('')}</ul>
    </details>`;
}
function selectTab(key, focus = false, trackChange = true) {
  if (trackChange && detailSession && detailSession.activeTab !== key) {
    detailSession.activeTab = key;
    detailSession.visitedTabs.add(key);
    trackDetailEvent('detail_tab_change', {
      hobbyId: detailSession.hobbyId,
      tab: key,
      uniqueTabsCount: detailSession.visitedTabs.size,
      elapsedMs: Date.now() - detailSession.openedAt,
    });
  }
  for (const tab of $$('.detail-tab[data-detail-tab]')) {
    const selected = tab.dataset.detailTab === key;
    const panelId = `detail-tab-${tab.dataset.detailTab}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(selected));
    tab.setAttribute('aria-controls', panelId);
    tab.tabIndex = selected ? 0 : -1;
    tab.classList.toggle('is-active', selected);
    tab.classList.toggle('active', selected);
    $(panelId).setAttribute('role', 'tabpanel');
    show($(panelId), selected);
    if (selected) {
      tab.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
      if (focus) tab.focus();
    }
  }
}
function openDetail(h, scored, opener, source = 'catalog') {
  currentHobby = h;
  clearTimeout(copyResetTimer);
  copyResetTimer = null;
  const img = $('modal-hero-img');
  $('detail-hero-banner').querySelector('.img-fallback')?.remove();
  const displayFallback = () => {
    img.hidden = true;
    if (!$('detail-hero-banner').querySelector('.img-fallback')) img.insertAdjacentHTML('afterend', fallback(h));
  };
  img.onerror = displayFallback;
  img.hidden = false;
  img.alt = h.imageAlt || h.name;
  const src = safeUrl(h.imageUrl, true);
  if (src) img.src = src;
  else { img.removeAttribute('src'); displayFallback(); }
  const dotColor = safeAccentColor(getCategory(h.category)?.accentColor);
  html('modal-category-badge', `<span class="category-dot" aria-hidden="true"${dotColor ? ` style="background-color:${e(dotColor)}"` : ''}></span><span>${e(categoryName(h))}</span>`);
  text('modal-difficulty-badge', label(lookup(DIFFICULTY_LABELS, h.difficulty), h.difficulty));
  text('modal-title', h.name);
  text('modal-tagline', h.shortDescription);
  text('modal-time-val', `${h.time_commitment.min_hours_weekly} saat/hafta`);
  text('modal-first-try-val', `${h.first_try_guide.duration_minutes} dakika`);
  text('modal-budget-val', formatTL(h.budget.initial_setup_min));
  text('modal-env-val', locationName(h));
  html('modal-facts-strip', renderDetailFacts(h));
  show($('modal-match-panel'), !!scored);
  html('modal-match-panel', scored ? matchPanel(scored) : '');
  text('tab-materials', `Malzemeler (${list(h.starter_kit).length})`);
  text('tab-resources', `Kaynaklar (${list(h.learning_resources).length})`);
  html('detail-tab-first-try', firstTry(h));
  html('detail-tab-plan', plan(h));
  html('detail-tab-materials', materials(h));
  html('detail-tab-resources', resources(h));
  detailSession = {
    hobbyId: String(h.id),
    category: String(h.category),
    source,
    hasMatchPanel: Boolean(scored),
    openedAt: Date.now(),
    activeTab: 'first-try',
    visitedTabs: new Set(['first-try']),
    didAct: false,
  };
  selectTab('first-try', false, false);
  updateDetailFavorite();
  const shareBtn = $('btn-share-hobby');
  shareBtn.classList.remove('is-copied');
  shareBtn.innerHTML = `${icon('copy', 16)}<span>Planı kopyala</span>`;
  openModal('detail-modal', 'close-detail-btn', opener);
  const bodyEl = $('detail-modal').querySelector('.modal-body');
  if (bodyEl) bodyEl.scrollTop = 0;
  const tabsEl = $('detail-modal').querySelector('.detail-tabs');
  if (tabsEl) tabsEl.scrollLeft = 0;
  trackDetailEvent('detail_open', {
    hobbyId: detailSession.hobbyId,
    category: detailSession.category,
    source: detailSession.source,
    hasMatchPanel: detailSession.hasMatchPanel,
  });
}
async function copyCurrentHobbyPlan() {
  const h = currentHobby;
  if (!h) return;
  const g = h.first_try_guide;
  const value = [h.name, `${g.task_title} · ${g.duration_minutes} dakika`,
    ...list(g.steps).map((s, i) => `${i + 1}. ${s}`),
    `Minimum zorunlu başlangıç: ${formatTL(mandatoryCost(h))}`,
    ...list(h.quit_reasons).map(q => `${q.reason}\n${q.solution}`)].join('\n\n');
  let copied = false;
  try { await navigator.clipboard.writeText(value); copied = true; }
  catch {
    const field = document.createElement('textarea');
    field.value = value;
    $('detail-modal').append(field);
    field.select();
    try { copied = document.execCommand('copy'); } catch { /* Elle kopyalama desteklenir. */ }
    if (!copied) {
      field.setAttribute('aria-label', 'Kopyalayacağın plan');
      field.readOnly = true;
      field.dataset.copyPlan = '';
      field.focus();
      field.select();
    } else { field.remove(); $('btn-share-hobby').focus(); }
  }
  if (detailSession) {
    if (copied) detailSession.didAct = true;
    trackDetailEvent('detail_copy_plan', {
      hobbyId: detailSession.hobbyId,
      source: detailSession.source,
      activeTab: detailSession.activeTab,
      copied,
    });
  }
  if (currentHobby === h) {
    const shareBtn = $('btn-share-hobby');
    clearTimeout(copyResetTimer);
    if (copied) {
      shareBtn.classList.add('is-copied');
      shareBtn.innerHTML = `${icon('check', 16)}<span>Plan kopyalandı</span>`;
      announce('Plan kopyalandı');
      copyResetTimer = setTimeout(() => {
        copyResetTimer = null;
        if (currentHobby === h && activeModal === $('detail-modal')) {
          shareBtn.classList.remove('is-copied');
          shareBtn.innerHTML = `${icon('copy', 16)}<span>Planı kopyala</span>`;
        }
      }, 2500);
    } else {
      shareBtn.classList.remove('is-copied');
      shareBtn.innerHTML = `${icon('copy', 16)}<span>Seçili planı kopyalayabilirsin</span>`;
      announce('Seçili planı kopyalayabilirsin');
    }
  }
}
function simulator() {
  const input = $('screentime-slider');
  const daily = Number(input.value);
  const s = calculateTimeSimulator(daily);
  const hoursFmt = s.yearlyHoursFormatted ?? number(s.yearlyHours);
  const daysFmt = s.yearlyDaysFormatted ?? number(s.yearlyDays);
  const remainingFmt = s.scenarios?.[0]?.remainingHoursFormatted ?? number(s.yearlyHours - s.allocatedYearlyHours);
  input.setAttribute('aria-valuetext', `Günde ${number(s.dailyHours ?? daily)} saat ekran süresi`);
  text('st-hours-display', number(s.dailyHours ?? daily));
  text('st-yearly-hours', `${hoursFmt} saat / yıl`);
  text('st-yearly-days', `≈ ${daysFmt} tam gün kesintisiz ekran`);
  text('st-awake-percent', `%${number(s.awakePercent)}`);
  text('st-achieve-hours-highlight', `${hoursFmt} saat / yıl`);
  text('st-awake-note', TIME_SIMULATOR_CONFIG.awakeAssumption);
  html('st-simulator-disclaimer', `Seçenekler bağımsız alternatiflerdir; ekran sürenin yalnızca <strong class="fraction-emphasis">5’te 1’ini (günde ${e(s.allocatedDailyLabel)})</strong> tek bir hobiye ayırsaydın · Kalan ekran süresi: ${e(remainingFmt)} saat/yıl.`);
  html('st-scenarios-grid', (s.scenarios ?? []).map(item =>
    `<article class="scenario-card">
      <div class="scenario-card-head">
        <span class="scenario-icon" aria-hidden="true">${icon(item.icon, 18)}</span>
        <h4>${e(item.label)}</h4>
        <button type="button" class="scenario-toggle-btn" aria-label="${e(item.label)} varsayımını gör" aria-expanded="false" aria-controls="scenario-note-${e(item.id)}">${icon('info', 16)}</button>
      </div>
      <strong class="scenario-value">${e(item.valueText)} ${e(item.unitText)}</strong>
      <p class="scenario-cadence">${e(item.cadence)}</p>
      <div class="scenario-popover" id="scenario-note-${e(item.id)}">
        <span class="scenario-popover-meta">${e(number(item.yearlyHoursUsed))} saat/yıl · 5’te 1’i · Kalan: ${e(item.remainingHoursFormatted)} saat/yıl</span>
        <span>${e(item.assumption)}</span>
      </div>
    </article>`).join(''));
  save('dailyHours', daily);
}
function bindCards(gridId, recommended) {
  const grid = $(gridId);
  grid.addEventListener('error', event => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement)) return;
    const h = hobbiesById.get(img.closest('[data-hobby]')?.dataset.hobby);
    if (h) { img.insertAdjacentHTML('afterend', fallback(h)); img.remove(); }
  }, true);
  grid.addEventListener('click', event => {
    if (event.target.closest('[data-revise]')) { startWizard(resultMode); return; }
    const article = event.target.closest('[data-hobby]');
    if (!article) return;
    const id = article.dataset.hobby;
    if (event.target.closest('.card-fav-btn')) {
      event.stopPropagation();
      toggleFavorite(id);
      return;
    }
    const h = hobbiesById.get(id);
    const source = gridId === 'hobby-grid' ? 'catalog' : gridId === 'top-matches-grid' ? 'recommendation_primary' : 'recommendation_alt';
    if (h) openDetail(h, recommended ? results?.allScored.find(item => String(item.id) === id) : null,
      article.querySelector('.card-detail-btn'), source);
  });
}
function init() {
  inject();
  initClarityConsent();
  text('hero-eyebrow', `${HOBBIES.length} hobi · Şeffaf başlangıç maliyeti ve rehber`);
  selectMode(selectedTestMode);
  for (const el of $$('.hero-mode-option[data-select-mode]')) el.addEventListener('click', () => selectMode(el.dataset.selectMode));
  on('mobile-menu-btn', 'click', () => menu($('mobile-menu-btn').getAttribute('aria-expanded') !== 'true'));
  for (const id of ['open-wizard-btn', 'nav-wizard-btn', 'manifesto-start-wizard-btn']) on(id, 'click', event => {
    event.preventDefault();
    startWizard();
  });
  for (const id of ['btn-show-all-hobbies', 'hero-browse-catalog', 'manifesto-view-catalog-btn']) on(id, 'click', event => {
    event.preventDefault();
    menu(false);
    $('catalog-section').scrollIntoView({ behavior: scrollBehavior() });
  });
  on('btn-nav-manifesto', 'click', event => {
    event.preventDefault();
    menu(false);
    ($('manifesto-section') ?? $('screentime-slider').closest('section') ?? $('screentime-slider')).scrollIntoView({ behavior: scrollBehavior() });
  });
  for (const id of ['btn-methodology', 'footer-methodology-btn']) on(id, 'click', event => {
    event.preventDefault();
    openModal('methodology-modal', 'close-methodology-btn');
  });
  for (const el of $$('[data-metric-icon]')) el.innerHTML = icon(el.dataset.metricIcon, 16);
  for (const id of ['close-methodology-btn', 'btn-close-methodology', 'close-wizard-btn']) on(id, 'click', () => closeModal('close_button'));
  on('close-detail-btn', 'click', () => closeModal('close_button'));
  for (const id of ['detail-modal', 'wizard-modal', 'methodology-modal']) {
    on(id, 'click', event => { if (event.target === activeModal) closeModal('backdrop'); });
    on(id, 'cancel', event => { event.preventDefault(); closeModal('escape'); });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (activeModal) { event.preventDefault(); closeModal('escape'); } else menu(false);
    }
    if (event.key !== 'Tab' || !activeModal) return;
    const elements = [...activeModal.querySelectorAll('button, a[href], input, textarea, select, summary, [tabindex]')]
      .filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length);
    const edge = event.shiftKey ? elements[0] : elements.at(-1);
    if (edge && document.activeElement === edge) {
      event.preventDefault();
      (event.shiftKey ? elements.at(-1) : elements[0]).focus();
    }
  });
  function chooseWeeklyHours(input) {
    const s = getActiveSteps(selectedTestMode)[wizardIndex];
    if (s?.type !== 'range') return;
    const val = Number(input.value);
    draft[s.key] = String(val);
    saveDraft(draft);
    const info = formatWeeklyRange(val, s.range.max);
    text('wizard-range-output', info.label);
    text('wizard-range-meta', info.meta);
    input.setAttribute('aria-valuetext', info.label);
    $('wizard-step-content').querySelector('[data-range-any]')?.classList.remove('is-selected');
    $('wizard-step-content').querySelector('[data-range-any]')?.setAttribute('aria-pressed', 'false');
  }
  on('wizard-step-content', 'input', event => {
    if (event.target.id === 'wizard-range-input') chooseWeeklyHours(event.target);
  });
  on('wizard-step-content', 'click', event => {
    // Başlangıç değerine tıklamak tek başına input olayı üretmez.
    if (event.target.id === 'wizard-range-input') return chooseWeeklyHours(event.target);
    const btn = event.target.closest('button');
    if (!btn || btn.disabled) return;
    let clickedIdx = null;
    if (btn.hasAttribute('data-change-mode')) wizardIndex = -1;
    else if (btn.dataset.wizardMode) selectMode(btn.dataset.wizardMode);
    else if (btn.hasAttribute('data-range-any')) {
      const s = getActiveSteps(selectedTestMode)[wizardIndex];
      if (draft[s.key] === 'any') delete draft[s.key];
      else draft[s.key] = 'any';
      saveDraft(draft);
      renderWizard(false);
      $('wizard-step-content').querySelector('[data-range-any]')?.focus();
      return;
    } else if (btn.hasAttribute('data-choice')) {
      clickedIdx = Number(btn.dataset.choice);
      const s = getActiveSteps(selectedTestMode)[wizardIndex];
      const choice = s.choices[clickedIdx];
      if (!choice) delete draft[s.key];
      else if (!s.multi) draft[s.key] = choice.value;
      else if (isExclusiveChoice(choice.value)) draft[s.key] = choice.value;
      else {
        const next = list(draft[s.key]).map(String).filter(v => !isExclusiveChoice(v));
        const pos = next.indexOf(String(choice.value));
        if (pos >= 0) next.splice(pos, 1);
        else if (!s.maxSelect || next.length < s.maxSelect) next.push(String(choice.value));
        if (next.length) draft[s.key] = next;
        else delete draft[s.key];
      }
      saveDraft(draft);
    }
    renderWizard(false);
    const target = clickedIdx !== null
      ? $('wizard-step-content').querySelector(`[data-choice="${clickedIdx}"]`)
      : $('wizard-step-content').querySelector('[aria-pressed="true"]');
    (target ?? $('wizard-next-btn')).focus();
  });
  on('wizard-prev-btn', 'click', () => { wizardIndex = Math.max(-1, wizardIndex - 1); renderWizard(true); });
  on('wizard-next-btn', 'click', () => {
    if (wizardIndex === getActiveSteps(selectedTestMode).length - 1) finishWizard();
    else { wizardIndex++; renderWizard(true); }
  });
  on('btn-recalculate', 'click', () => startWizard(resultMode ?? selectedTestMode));
  on('btn-upgrade-test', 'click', () => startWizard(modes[Math.min(modes.length - 1, modes.indexOf(resultMode) + 1)]));
  on('btn-clear-recommendations', 'click', () => {
    results = null; resultMode = null; activePrefs = {}; answers = {}; draft = {};
    save('answers', {});
    saveDraft(null);
    renderRecommendations();
    $('open-wizard-btn').focus();
  });
  const threshold = $('match-threshold-slider');
  for (const key of ['min', 'max', 'step']) {
    if (Number.isFinite(MATCH_THRESHOLDS[key])) threshold[key] = String(MATCH_THRESHOLDS[key]);
  }
  threshold.value = read('threshold', MATCH_THRESHOLDS.default ?? MATCH_THRESHOLDS.defaultPercent ?? threshold.value);
  function updateThreshold() {
    currentThresholdPercent = Number(threshold.value);
    text('slider-val-display', `%${number(currentThresholdPercent)}`);
    save('threshold', currentThresholdPercent);
    if (results) evaluate();
  }
  on('match-threshold-slider', 'input', updateThreshold);
  updateThreshold();
  html('budget-filter-select', '<option value="all">Tüm bütçeler</option>' + entries(BUDGET_TIERS)
    .filter(([key]) => key !== 'flexible')
    .map(([key, item]) => `<option value="${e(key)}">${e(item.label)} (${e(item.rangeLabel)})</option>`).join(''));
  html('location-filter-select', '<option value="all">Tüm mekanlar</option>' + locationList.map(([key, item]) =>
    `<option value="${e(key)}">${e(label(item, key))}</option>`).join(''));
  text('catalog-price-note', `${APP_META.priceDisclaimer} Son kontrol: Aralık 2026.`);
  on('category-filter-bar', 'click', event => {
    const btn = event.target.closest('[data-category]');
    if (btn) { catalogCategory = btn.dataset.category; visibleCatalogLimit = ITEMS_PER_PAGE; renderCatalog(); }
  });
  on('rec-category-filter-bar', 'click', event => {
    const btn = event.target.closest('[data-category]');
    if (btn) { recCategory = btn.dataset.category; visiblePrimaryLimit = RECOMMENDATIONS_PER_PAGE; visibleAltLimit = RECOMMENDATIONS_PER_PAGE; renderRecommendations(); }
  });
  on('hobby-search-input', 'input', () => { visibleCatalogLimit = ITEMS_PER_PAGE; renderCatalog(); });
  for (const id of ['budget-filter-select', 'location-filter-select']) on(id, 'change', () => { visibleCatalogLimit = ITEMS_PER_PAGE; renderCatalog(); });
  on('btn-reset-catalog-filters', 'click', () => {
    catalogCategory = 'all';
    visibleCatalogLimit = ITEMS_PER_PAGE;
    $('hobby-search-input').value = '';
    $('budget-filter-select').value = $('location-filter-select').value = 'all';
    renderCatalog();
  });
  bindCards('hobby-grid', false);
  bindCards('top-matches-grid', true);
  bindCards('alternative-matches-grid', true);
  const tabs = $$('.detail-tab[data-detail-tab]');
  for (const [i, tab] of tabs.entries()) {
    tab.addEventListener('click', () => selectTab(tab.dataset.detailTab));
    tab.addEventListener('keydown', event => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (i + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (i - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      selectTab(tabs[nextIndex].dataset.detailTab, true);
    });
  }
  $('detail-modal').addEventListener('toggle', event => {
    const target = event.target;
    if (!(target instanceof HTMLDetailsElement) || !detailSession) return;
    trackDetailEvent('detail_accordion_toggle', {
      hobbyId: detailSession.hobbyId,
      section: target.dataset.accordionSection || 'details',
      opened: target.open,
    });
  }, true);
  on('modal-fav-btn', 'click', () => {
    if (!currentHobby) return;
    const grid = lastFocusedEl?.closest('.hobby-card')?.parentElement;
    const id = String(currentHobby.id);
    toggleFavorite(id);
    if (detailSession) {
      detailSession.didAct = true;
      trackDetailEvent('detail_favorite_toggle', {
        hobbyId: detailSession.hobbyId,
        source: detailSession.source,
        activeTab: detailSession.activeTab,
        favorited: favorites.has(id),
      });
    }
    lastFocusedEl = [...(grid?.querySelectorAll('.hobby-card') ?? [])]
      .find(el => el.dataset.hobby === id)?.querySelector('.card-detail-btn') ?? $('hobby-search-input');
  });
  on('btn-share-hobby', 'click', () => {
    $('detail-modal').querySelector('[data-copy-plan]')?.remove();
    void copyCurrentHobbyPlan();
  });
  on('detail-modal', 'focusout', event => {
    if (event.target.hasAttribute('data-copy-plan')) event.target.remove();
  });
  $('screentime-slider').value = read('dailyHours', TIME_SIMULATOR_CONFIG.defaultDailyHours ?? $('screentime-slider').value);
  on('screentime-slider', 'input', simulator);
  const closeScenarioPopovers = (except = null) => {
    for (const btn of $$('#st-scenarios-grid .scenario-toggle-btn[aria-expanded="true"]')) {
      const card = btn.closest('.scenario-card');
      if (card === except) continue;
      card?.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  };
  const toggleScenarioPopover = btn => {
    const card = btn.closest('.scenario-card');
    const nextOpen = btn.getAttribute('aria-expanded') !== 'true';
    closeScenarioPopovers(card);
    card?.classList.toggle('is-open', nextOpen);
    btn.setAttribute('aria-expanded', String(nextOpen));
  };
  on('st-scenarios-grid', 'click', event => {
    const card = event.target.closest('.scenario-card');
    const btn = card?.querySelector('.scenario-toggle-btn');
    if (btn) toggleScenarioPopover(btn);
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('#st-scenarios-grid .scenario-card')) closeScenarioPopovers();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeScenarioPopovers();
  });
  simulator();
  renderCatalog();
  renderRecommendations();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
