import { BUDGET_TIERS, MONTHLY_BUDGET_TIERS, formatTL } from './config/appConfig.js';

export const modes = ['quick', 'balanced', 'detailed'];

// Eski başlangıç kodları farklı dönemlerde farklı tutarları temsil etti.
// Belirsiz bir kaydı güvenli olan düşük tutarla göster, yeni yanıtta tutarı sakla.
export function restoreAnswers(saved) {
  const answers = { ...saved };
  const setup = { low: '800', medium: '2500' };
  const monthly = { up_to_200: '200', up_to_500: '500', low: '500', medium: '1500' };
  if (Object.hasOwn(setup, answers.budgetLimit)) answers.budgetLimit = setup[answers.budgetLimit];
  if (Object.hasOwn(monthly, answers.monthlyBudget)) answers.monthlyBudget = monthly[answers.monthlyBudget];
  return answers;
}

export function choicesFor(step, answers) {
  const { key, choices } = step;
  if (key !== 'budgetLimit' && key !== 'monthlyBudget') return choices;
  const value = answers[key];
  if (!/^\d+$/.test(value) || choices.some(c => c.value === value)) return choices;
  const amount = Number(value);
  if (!Number.isSafeInteger(amount) || amount <= 0) return choices;
  return [...choices, { value, label: `${formatTL(amount)}’ye kadar (kayıtlı sınırın)` }];
}

const step = (mode, key, title, choices, options = {}) => ({
  mode, key, title, choices,
  type: options.type ?? 'choice',
  range: options.range ?? null,
  multi: Boolean(options.multi),
  maxSelect: options.maxSelect ?? null,
});
export const isExclusiveChoice = value => value === 'any' || value === 'flexible';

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
    { value: String(BUDGET_TIERS.low.max), label: `${formatTL(BUDGET_TIERS.low.max)}’ye kadar` },
    { value: String(BUDGET_TIERS.medium.max), label: `${formatTL(BUDGET_TIERS.medium.max)}’ye kadar` },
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
  step('balanced', 'monthlyBudget', 'Başladıktan sonra aylık ne kadar sarf gideri kabul edersin?',
    Object.values(MONTHLY_BUDGET_TIERS).map(({ id, max, label }) => ({
      value: id === 'low' || id === 'medium' ? String(max) : id, label,
    }))),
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

export const getActiveSteps = mode => ALL_WIZARD_STEPS.filter(s => modes.indexOf(s.mode) <= modes.indexOf(mode));
