import { inject } from '@vercel/analytics';
import { initClarityConsent } from './clarity.js';
import { HOBBIES } from './data/hobbies.js';
import { evaluateHobbyRecommendations } from './scoringEngine.js';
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
const step = (mode, key, title, choices) => ({ mode, key, title, choices });
const ALL_WIZARD_STEPS = [
  // Quick (8 core questions matching scoringEngine.js v5 weights)
  step('quick', 'interest', 'Bir hobiden en çok ne bekliyorsun?', [
    { value: 'craft_making', label: 'Elimle somut bir şey üretmek' },
    { value: 'mental_focus', label: 'Zihnimi zorlamak ve odaklanmak' },
    { value: 'physical_movement', label: 'Bedenimi hareket ettirmek' },
    { value: 'digital_creative', label: 'Dijital dünyada üretmek' },
    { value: 'collecting_curation', label: 'Keşfetmek, tatmak ve biriktirmek' },
    { value: 'any', label: 'Henüz bilmiyorum, her alana açığım' },
  ]),
  step('quick', 'budgetLimit', 'Başlangıçta ne kadar bütçe ayırabilirsin?', [
    { value: 'zero', label: 'Ücretsiz (0 TL)' },
    { value: 'low', label: 'Düşük (1–800 TL)' },
    { value: 'medium', label: 'Orta (801–2.500 TL)' },
    { value: 'flexible', label: 'Esnek (bütçe kısıtı yok)' },
  ]),
  step('quick', 'weeklyHours', 'Haftada ortalama kaç saat ayırabilirsin?', [
    { value: '2', label: 'Haftada 1–2 saat' },
    { value: '4', label: 'Haftada 3–5 saat' },
    { value: '7', label: 'Haftada 6+ saat' },
  ]),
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
  ]),
  step('quick', 'physicalIntensity', 'Nasıl bir fiziksel aktivite seviyesi arıyorsun?', [
    { value: 'sedentary', label: 'Dingin / hareketsiz (masa başı)' },
    { value: 'light', label: 'Hafif ve dengeli hareket' },
    { value: 'active', label: 'Yüksek tempolu ve terleten aktivite' },
    { value: 'flexible', label: 'Fark etmez, esneğim' },
  ]),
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
  ]),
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
  ]),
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
  ]),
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
    { value: 'portability', label: 'Taşınabilirlik' },
    { value: 'firstWin', label: 'Hızlı ilk sonuç' },
  ]),
];
const ITEMS_PER_PAGE = 18;
let visibleCatalogLimit = ITEMS_PER_PAGE;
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
let activeModal = null;
let lastFocusedEl = null;
let previousOverflow = '';
const favorites = new Set(list(read('favorites', [])).map(String).filter(id => hobbiesById.has(id)));

function modeNote(mode) {
  const count = getActiveSteps(mode).length;
  const summary = getTestModeSummary(mode, count);
  const note = typeof summary === 'string' ? summary : summary?.description ?? summary?.note;
  return `${modeName(mode)} · ${count} soru${note ? ` · ${note}` : ''}`;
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
function closeModal() {
  if (!activeModal) return;
  const modal = activeModal;
  activeModal = null;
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
function renderWizard() {
  const steps = getActiveSteps(selectedTestMode);
  const pickMode = wizardIndex < 0;
  const current = steps[wizardIndex];
  text('wizard-step-label', pickMode ? 'Test modunu seç' : `${modeName(selectedTestMode)} · ${wizardIndex + 1} / ${steps.length}`);
  const percent = pickMode ? 0 : Math.round((wizardIndex + 1) * 100 / steps.length);
  $('wizard-progress-bar').style.width = `${percent}%`;
  $('wizard-progress-bar').setAttribute('aria-valuenow', String(percent));
  $('wizard-prev-btn').disabled = pickMode;
  text('wizard-prev-btn', wizardIndex === 0 ? 'Modu değiştir' : 'Geri');
  text('wizard-next-btn', pickMode ? 'Teste başla' : wizardIndex === steps.length - 1 ? 'Önerilerimi gör' : 'Devam et');
  if (pickMode) {
    html('wizard-step-content', `<h2>Nasıl bir test istersin?</h2>${modes.map(mode =>
      `<button type="button" class="wizard-option${mode === selectedTestMode ? ' is-selected' : ''}" data-wizard-mode="${mode}" aria-pressed="${mode === selectedTestMode}">${e(modeNote(mode))}</button>`).join('')}`);
    return;
  }
  const choices = current.choices;
  html('wizard-step-content', `<h2>${e(current.title)}</h2>
    <div class="wizard-options">${choices.map((choice, i) => {
      const selected = draft[current.key] === choice.value;
      return `<button type="button" class="wizard-option${selected ? ' is-selected' : ''}" data-choice="${i}" aria-pressed="${selected}">${e(choice.label)}</button>`;
    }).join('')}</div>`);
}
function startWizard(mode = selectedTestMode) {
  selectMode(mode);
  draft = { ...answers };
  wizardIndex = 0;
  renderWizard();
  openModal('wizard-modal', 'close-wizard-btn');
}
function finishWizard() {
  answers = { ...draft };
  save('answers', answers);
  resultMode = selectedTestMode;
  activePrefs = Object.fromEntries(getActiveSteps(resultMode)
    .filter(s => answers[s.key] !== undefined)
    .map(s => [s.key, answers[s.key]]));
  recCategory = 'all';
  closeModal();
  evaluate();
  $('recommendations-section').scrollIntoView({ block: 'start' });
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
      ${recommended ? `<span class="card-rank-badge">#${rank}</span>` : ''}
      <button type="button" class="card-fav-btn" aria-label="${e(h.name)} için favori seçimini değiştir" aria-pressed="${fav}">${icon('heart')}</button></div>
    <div class="card-body" style="display:flex;flex-direction:column;flex:1">
      <div class="card-meta-top"><span class="category-badge">${e(categoryName(h))}</span>
      ${recommended ? `<span class="match-score-pill">%${e(number(h.matchPercentage))} uyum</span>` : ''}</div>
      <h3 class="card-title">${e(h.name)}</h3><p class="card-snippet">${e(h.shortDescription)}</p>
      ${alternative ? '<strong class="alternative-badge">Alternatif</strong>' : ''}
      ${recommended ? `<div class="card-reasons"><strong>Neden sana uygun?</strong>${h.reasons?.length ? bullets(h.reasons.slice(0, 3)) : '<p>Belirgin bir uyum gerekçesi bulunamadı.</p>'}</div>` : ''}
      ${recommended && notes.length ? `<p class="card-caveat">${e(notes[0])}</p>` : ''}
      <div class="card-specs"><span>${e(formatTL(h.budget.initial_setup_min))}</span> <span>${e(h.time_commitment.min_hours_weekly)} sa/hf</span> <span>${e(locationName(h))}</span></div>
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
function renderRecommendations() {
  show($('recommendations-section'), !!results);
  if (!results) return;
  const { primaryMatches, alternativeMatches, excludedCount, activeCriteriaCount } = results;
  const visible = h => recCategory === 'all' || String(h.category) === recCategory;
  const primary = primaryMatches.filter(visible);
  const alternatives = alternativeMatches.filter(visible);
  text('rec-mode-badge', modeName(resultMode));
  text('rec-heading-title', 'Sana uygun hobiler');
  text('recommendation-summary-text', `${activeCriteriaCount} etkin kriterine göre ${primaryMatches.length} ana eşleşme ve ${alternativeMatches.length} alternatif var. ${excludedCount} hobi dışarıda kaldı.`);
  filterBar('rec-category-filter-bar', [...primaryMatches, ...alternativeMatches], recCategory);
  text('primary-group-count', primary.length);
  html('top-matches-grid', primary.length ? primary.map((h, i) => card(h, i + 1)).join('') :
    `<div class="empty-state"><p>${primaryMatches.length ? 'Bu kategoride ana eşleşme bulunamadı.' : 'Bu eşikte tüm kısıtlarını karşılayan hobi bulunamadı'}</p><button type="button" data-revise>Kriterlerini güncelle</button></div>`);
  show($('alternative-matches-section'), alternatives.length > 0);
  html('alternative-matches-grid', alternatives.map((h, i) => card(h, i + 1, true)).join(''));
  show($('btn-upgrade-test'), resultMode !== modes.at(-1));
}
function evaluate() {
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
  $('modal-fav-btn').setAttribute('aria-pressed', String(pressed));
  html('modal-fav-btn', `${icon('heart')} ${pressed ? 'Favorilerimden çıkar' : 'Favorilerime ekle'}`);
}
const mandatoryCost = h => list(h.starter_kit).reduce((sum, k) => sum + (k.is_mandatory ? Number(k.approx_cost) || 0 : 0), 0);
function firstTry(h) {
  const g = h.first_try_guide;
  return section(g.task_title, row('Ayıracağın süre', `${g.duration_minutes} dakika`) +
    section('İhtiyacın olan malzemeler', bullets(g.materials_needed)) +
    row('Evdeki ücretsiz alternatif', g.home_alternative) + section('Adımlar', bullets(g.steps, 'ol')) +
    row('Başarı ölçütün', g.success_criterion) + row('Beklenen sonuç', g.expected_outcome) +
    (g.safety_note ? `<aside class="safety-note"><strong>Güvenliğin için</strong><p>${e(g.safety_note)}</p></aside>` : ''));
}
function plan(h) {
  const days = list(h.seven_day_plan);
  const total = days.reduce((sum, day) => sum + Number(day.duration_minutes || 0), 0);
  return row('Haftalık toplam', `${number(total)} dakika (${number(total / 60)} saat)`) +
    days.map(d => `<article class="plan-day"><h3>${e(d.day)}. gün · ${e(d.title)}</h3>${row('Amacın', d.goal)}${row('Süre', `${d.duration_minutes} dakika`)}<p>${e(d.activity)}</p></article>`).join('');
}
function materials(h) {
  const group = required => {
    const items = list(h.starter_kit).filter(k => Boolean(k.is_mandatory) === required);
    return section(required ? 'Zorunlu malzemeler' : 'İsteğe bağlı malzemeler', items.length ?
      `<ul>${items.map(k => `<li>${e(k.item)} · ${e(formatTL(k.approx_cost))}${k.note ? `<p>${e(k.note)}</p>` : ''}</li>`).join('')}</ul>` : '<p>Bu grupta malzeme yok.</p>');
  };
  return group(true) + group(false) + row('Minimum zorunlu başlangıç', formatTL(mandatoryCost(h))) +
    row('Aylık tahmini tekrarlayan gider', formatTL(h.budget.monthly_recurring_min)) +
    `<p>${e(APP_META.priceDisclaimer)}</p>` + row('Son kontrol', h.budget.price_verified_at || 'Tarih belirtilmedi');
}
function resources(h) {
  return section('Öğrenme kaynakları', `<ul>${list(h.learning_resources).map(r => {
    const url = safeUrl(r.url);
    const language = /^(tr|türk)/i.test(r.language) ? 'TR' : /^(en|ing)/i.test(r.language) ? 'EN' : r.language;
    return `<li>${url ? `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(r.title)}</a>` : e(r.title)}
      <span>${e(language)}</span> <span>${e(r.is_search ? 'YouTube araması' : r.type)}</span>
      ${r.verified === false ? '<small>Bağlantı doğrulanmadı</small>' : ''}</li>`;
  }).join('')}</ul>`) + section('Sık yapılan hatalar', bullets(h.common_mistakes)) +
    section('Devam etmek zorlaştığında', list(h.quit_reasons).map(q =>
      `<details><summary>${e(q.reason)}</summary><p>${e(q.solution)}</p></details>`).join(''));
}
function matchPanel(h) {
  const details = [...list(h.criterionDetails)].sort((a, b) => b.contributionPercent - a.contributionPercent);
  return `<h3>%${e(number(h.matchPercentage))} uyum</h3>` + section('Neden sana uygun?', bullets(h.reasons)) +
    section('Dikkat etmen gerekenler', warnings(h).length ? bullets(warnings(h)) : '<p>Ek bir uyarı yok.</p>') +
    `<details><summary>Kriterlerin katkısını incele</summary><ul>${details.map(d => {
      const contribution = Number(d.contributionPercent) || 0;
      return `<li><strong>${e(d.label)}</strong> · %${e(number(contribution))}
        <progress max="100" value="${Math.max(0, Math.min(100, contribution))}" aria-label="${e(d.label)}"></progress>
        ${row('Tercihin', d.userChoiceLabel)}${row('Hobinin özelliği', d.hobbyFact)}
        <p>${e(d.reason)}</p>${d.caveat ? `<p class="card-caveat">${e(d.caveat)}</p>` : ''}</li>`;
    }).join('')}</ul></details>`;
}
function selectTab(key, focus = false) {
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
    if (selected && focus) tab.focus();
  }
}
function openDetail(h, scored, opener) {
  currentHobby = h;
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
  text('modal-category-badge', categoryName(h));
  text('modal-difficulty-badge', label(lookup(DIFFICULTY_LABELS, h.difficulty), h.difficulty));
  text('modal-title', h.name);
  text('modal-tagline', h.shortDescription);
  text('modal-time-val', `${h.time_commitment.min_hours_weekly} sa/hf`);
  text('modal-first-try-val', `${h.first_try_guide.duration_minutes} dakika`);
  text('modal-budget-val', formatTL(h.budget.initial_setup_min));
  text('modal-env-val', locationName(h));
  show($('modal-match-panel'), !!scored);
  html('modal-match-panel', scored ? matchPanel(scored) : '');
  html('detail-tab-first-try', firstTry(h));
  html('detail-tab-plan', plan(h));
  html('detail-tab-materials', materials(h));
  html('detail-tab-resources', resources(h));
  selectTab('first-try');
  updateDetailFavorite();
  text('btn-share-hobby', 'Planı kopyala');
  openModal('detail-modal', 'close-detail-btn', opener);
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
  if (currentHobby === h) text('btn-share-hobby', copied ? 'Plan kopyalandı' : 'Seçili planı kopyalayabilirsin');
}
function simulator() {
  const input = $('screentime-slider');
  const daily = Number(input.value);
  const s = calculateTimeSimulator(daily);
  const hoursFmt = s.yearlyHoursFormatted ?? number(s.yearlyHours);
  const daysFmt = s.yearlyDaysFormatted ?? number(s.yearlyDays);
  text('st-hours-display', number(s.dailyHours ?? daily));
  text('st-yearly-hours', `${hoursFmt} saat / yıl`);
  text('st-yearly-days', `≈ ${daysFmt} tam gün kesintisiz ekran`);
  text('st-awake-percent', `%${number(s.awakePercent)}`);
  text('st-achieve-hours-highlight', `${hoursFmt} saat / yıl`);
  text('st-awake-note', TIME_SIMULATOR_CONFIG.awakeAssumption);
  text('st-simulator-disclaimer', s.disclaimer ?? TIME_SIMULATOR_CONFIG.disclaimer);
  html('st-scenarios-grid', (s.scenarios ?? []).map(item =>
    `<article class="scenario-card">
      <div class="scenario-card-head">
        <span class="scenario-icon" aria-hidden="true">${icon(item.icon, 20)}</span>
        <h4>${e(item.label)}</h4>
      </div>
      <p>${e(item.cadence)}</p>
      <strong>${e(item.valueText)} ${e(item.unitText)}</strong>
      <small>${e(number(item.yearlyHoursUsed))} saat/yıl · Ekran sürenin %${e(number(item.screenSharePercent))}’i · ${e(item.assumption)}</small>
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
    if (h) openDetail(h, recommended ? results?.allScored.find(item => String(item.id) === id) : null,
      article.querySelector('.card-detail-btn'));
  });
}
function init() {
  inject();
  initClarityConsent();
  text('hero-eyebrow', `${HOBBIES.length} hobi · Gerçek maliyet ve başlangıç rehberi`);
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
    $('catalog-section').scrollIntoView({ behavior: 'smooth' });
  });
  on('btn-nav-manifesto', 'click', event => {
    event.preventDefault();
    menu(false);
    ($('manifesto-section') ?? $('screentime-slider').closest('section') ?? $('screentime-slider')).scrollIntoView({ behavior: 'smooth' });
  });
  on('btn-methodology', 'click', event => {
    event.preventDefault();
    openModal('methodology-modal', 'close-methodology-btn');
  });
  for (const id of ['close-methodology-btn', 'btn-close-methodology', 'close-detail-btn', 'btn-close-detail-cta', 'close-wizard-btn']) on(id, 'click', closeModal);
  for (const id of ['detail-modal', 'wizard-modal', 'methodology-modal']) {
    on(id, 'click', event => { if (event.target === activeModal) closeModal(); });
    on(id, 'cancel', event => { event.preventDefault(); closeModal(); });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (activeModal) { event.preventDefault(); closeModal(); } else menu(false);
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
  on('wizard-step-content', 'click', event => {
    const btn = event.target.closest('button');
    if (!btn) return;
    if (btn.hasAttribute('data-change-mode')) wizardIndex = -1;
    else if (btn.dataset.wizardMode) selectMode(btn.dataset.wizardMode);
    else if (btn.hasAttribute('data-choice')) {
      const s = getActiveSteps(selectedTestMode)[wizardIndex];
      const choice = s.choices[Number(btn.dataset.choice)];
      if (choice) draft[s.key] = choice.value;
      else delete draft[s.key];
    }
    renderWizard();
    ($('wizard-step-content').querySelector('[aria-pressed="true"]') ?? $('wizard-next-btn')).focus();
  });
  on('wizard-prev-btn', 'click', () => { wizardIndex = Math.max(-1, wizardIndex - 1); renderWizard(); });
  on('wizard-next-btn', 'click', () => {
    if (wizardIndex === getActiveSteps(selectedTestMode).length - 1) finishWizard();
    else { wizardIndex++; renderWizard(); }
  });
  on('btn-recalculate', 'click', () => startWizard(resultMode ?? selectedTestMode));
  on('btn-upgrade-test', 'click', () => startWizard(modes[Math.min(modes.length - 1, modes.indexOf(resultMode) + 1)]));
  on('btn-clear-recommendations', 'click', () => {
    results = null; resultMode = null; activePrefs = {}; answers = {}; draft = {};
    save('answers', {});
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
    if (btn) { recCategory = btn.dataset.category; renderRecommendations(); }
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
      const offset = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!offset) return;
      event.preventDefault();
      selectTab(tabs[(i + offset + tabs.length) % tabs.length].dataset.detailTab, true);
    });
  }
  on('modal-fav-btn', 'click', () => {
    if (!currentHobby) return;
    const grid = lastFocusedEl?.closest('.hobby-card')?.parentElement;
    const id = String(currentHobby.id);
    toggleFavorite(id);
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
  simulator();
  renderCatalog();
  renderRecommendations();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
