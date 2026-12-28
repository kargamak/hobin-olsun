import { APP_META, MESS_LABELS, NOISE_LABELS, SOCIAL_LABELS, formatTL, formatVerifiedDate } from './config/appConfig.js';
import { bullets, e, icon, list, number, safeUrl, warnings } from './ui.js';
import { scheduleFor } from './schedule.js';

const row = (title, value) => `<p><strong>${e(title)}</strong> ${e(value)}</p>`;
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
const mandatoryCost = h => list(h.starter_kit).reduce((sum, k) => sum + (k.is_mandatory ? Number(k.approx_cost) || 0 : 0), 0);
export function renderDetailFacts(h) {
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
export function firstTry(h) {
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
export function plan(h) {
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
export function materials(h) {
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
export function resources(h) {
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
export function matchPanel(h) {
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

export function planText(h) {
  const g = h.first_try_guide;
  return [
    h.name, `${g.task_title} · ${g.duration_minutes} dakika`,
    g.materials_needed, g.safety_note,
    ...list(g.steps).map((s, i) => `${i + 1}. ${s}`),
    `Minimum zorunlu başlangıç: ${formatTL(mandatoryCost(h))}`,
    `7 günlük program · ${scheduleFor(h).total} dk`,
    ...h.seven_day_plan.map(d => `${d.day}. gün · ${d.title} (${d.duration_minutes} dk)\n${d.activity}\nHedef: ${d.goal}`),
    ...list(h.quit_reasons).map(q => `${q.reason}\n${q.solution}`),
  ].filter(Boolean).join('\n\n');
}
