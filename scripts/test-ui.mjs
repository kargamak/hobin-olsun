import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { preview } from 'vite';
import { HOBBIES } from '../src/data/hobbies.js';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
const url = server.resolvedUrls.local[0];
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(6000);
  const errors = [];
  const groups = new Set();
  const calls = [];
  let loads = 0;
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', r => { if (r.url().includes('/assets/hobbies-')) groups.add(r.url()); });
  await page.route('**/*', r => r.request().url().startsWith(url) ? r.continue() : r.abort());
  await page.exposeFunction('recordClarity', (...args) => calls.push(args));
  await page.route('https://www.clarity.ms/**', r => {
    loads++;
    return r.fulfill({ contentType: 'application/javascript',
      body: 'window.clarity=(...args)=>window.recordClarity(...args);window.clarityReady=true;' });
  });
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async text => { window.copied = text; } },
  }));
  const loc = s => page.locator(s);
  const click = s => loc(s).click();
  const open = async mode => {
    await click(`[data-select-mode="${mode}"]`);
    await click('#open-wizard-btn');
  };
  const advance = async count => {
    for (let i = 0; i < count; i++) await click('#wizard-next-btn');
  };
  const focused = async s => assert.ok(await page.evaluate(selector =>
    document.activeElement.matches(selector), s), s);
  const detail = async () => {
    await loc('#hobby-grid .card-detail-btn').first().click();
    await loc('#detail-modal').waitFor();
  };
  await page.goto(url);
  assert.equal(groups.size, 0);
  assert.ok(await loc('#consent-banner').isVisible());
  await open('detailed');
  await advance(1);
  await click('#close-wizard-btn');
  await detail();
  await click('#tab-plan');
  await click('#btn-share-hobby');
  assert.equal(await page.evaluate(() => Array.from(document.querySelectorAll('.plan-day h4'))
    .filter(el => window.copied.includes(el.innerText)).length), 7);
  await click('#modal-fav-btn');
  await click('#close-detail-btn');
  assert.equal(loads, 0);
  await click('#consent-accept');
  await page.waitForFunction(() => window.clarityReady);
  await detail();
  await click('#close-detail-btn');
  await click('#consent-settings-btn');
  await Promise.all([page.waitForEvent('load'), click('#consent-decline')]);
  assert.ok(calls.some(a => a[0] === 'event' && a[1] === 'detail_open'));
  await detail();
  await click('#close-detail-btn');
  assert.equal(await page.evaluate(() => typeof window.clarity), 'undefined');
  assert.equal(loads, 1);

  await click('#category-filter-bar [data-category="favorites"]');
  assert.equal(await loc('#hobby-grid .hobby-card').count(), 1);
  await focused('#category-filter-bar [aria-pressed="true"]');
  await click('#btn-reset-catalog-filters');
  await click('#btn-load-more');
  await focused('#hobby-grid .hobby-card:nth-child(19)');
  await page.evaluate(() => localStorage.setItem('hobin-olsun.v5.answers', JSON.stringify({
    interest: ['physical_movement'], budgetLimit: 'low', monthlyBudget: 'up_to_500', priority: ['budget'],
  })));
  await page.reload();
  await open('detailed');
  const selected = () => loc('#wizard-step-content [aria-pressed=true]').innerText();
  await advance(1);
  assert.match(await selected(), /800 TL/);
  await advance(9);
  assert.match(await selected(), /500 TL/);
  await advance(10);
  await click('#btn-clear-recommendations');
  await open('detailed');
  await advance(19);
  await click('[data-choice="2"]');
  await advance(1);
  assert.match(await loc('#recommendation-summary-text').innerText(), /Kırmızı çizgilerine uyan/);
  assert.equal(await loc('#top-matches-grid .match-score-pill').count(), 0);
  assert.equal(await loc('#match-threshold-slider').isVisible(), false);
  await click('#btn-load-more-recs');
  await focused('#top-matches-grid .hobby-card:nth-child(13)');
  await click('#rec-category-filter-bar [data-category="mental_focus"]');
  await focused('#rec-category-filter-bar [aria-pressed="true"]');
  await click('#btn-clear-recommendations');

  await page.setViewportSize({ width: 1300, height: 850 });
  await open('quick');
  await click('[data-choice="0"]');
  await advance(8);
  const summary = () => loc('#recommendation-summary-text').innerText();
  const baseline = await summary();
  await click('#btn-load-more-alts');
  await focused('#alternative-matches-grid .hobby-card:nth-child(13)');
  for (const steps of [14, 20]) {
    await click('#btn-upgrade-test');
    await advance(steps);
    assert.equal(await summary(), baseline);
  }
  await loc('#match-threshold-slider').press('End');
  assert.match(await loc('#top-matches-grid').innerText(), /%89/);
  await loc('#screentime-slider').press('End');
  assert.match(await loc('#st-yearly-hours').innerText(), /4.380/);
  await click('#footer-methodology-btn');
  await click('#btn-close-methodology');
  await click('#btn-clear-recommendations');
  for (let i = 0; i < HOBBIES.length; i += 40) {
    const h = HOBBIES[i];
    await loc('#hobby-search-input').fill(h.name);
    await click(`#hobby-grid [data-hobby="${h.id}"] .card-detail-btn`);
    await loc('#detail-modal').waitFor();
    assert.equal(await loc('#modal-title').innerText(), h.name);
    await click('#tab-plan');
    assert.equal(await loc('#detail-tab-plan .plan-day').count(), 7);
    assert.equal(await loc('#detail-tab-plan .plan-day h4').first().innerText(), h.seven_day_plan[0].title);
    await click('#tab-materials');
    assert.equal(await loc('#detail-tab-materials .material-item').count(), h.starter_kit.length);
    await click('#tab-resources');
    assert.equal(await loc('#detail-tab-resources .resource-card').count(), h.learning_resources.length);
    await click('#close-detail-btn');
  }
  assert.equal(groups.size, Math.ceil(HOBBIES.length / 40));
  assert.deepEqual(errors, []);
  console.log('Mobile and desktop UI passed, including all guide groups.');
} finally {
  await browser?.close();
  server.httpServer.closeAllConnections();
  server.httpServer.close();
}
