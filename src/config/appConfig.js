export const APP_META = Object.freeze({
  name: 'Hobin Olsun',
  totalHobbiesCount: 440,
  priceVerifiedAt: '2026-12',
  priceDisclaimer: 'Fiyatlar tahmini başlangıç aralıklarıdır; mağaza ve döneme göre değişebilir.',
});

function createCatalog(entries) {
  return Object.freeze(Object.fromEntries(
    entries.map((entry) => [entry.id, Object.freeze(entry)]),
  ));
}

function getEntry(catalog, id, field) {
  if (typeof id !== 'string' || !Object.hasOwn(catalog, id)) {
    throw new RangeError(`Geçerli bir ${field} seç.`);
  }
  return catalog[id];
}

export const TEST_MODES = createCatalog([
  {
    id: 'quick', label: 'Hızlı', title: 'Hızlı Test', questionCount: 8,
    duration: '~1 dk', sharpness: 1, icon: 'zap',
    description: '8 temel soruyla bütçene, vaktine ve ortamına uyan ilk yönü gör.',
  },
  {
    id: 'balanced', label: 'Dengeli', title: 'Dengeli Test', questionCount: 14,
    duration: '~2 dk', sharpness: 2, icon: 'scale',
    description: '14 soruyla seans ritmi, alan, zihinsel mod ve sosyal tarz dahil dengeli analiz.',
  },
  {
    id: 'detailed', label: 'Detaylı', title: 'Detaylı Test', questionCount: 20,
    duration: '~3 dk', sharpness: 3, icon: 'microscope',
    description: '20 soruyla taşınabilirlik, duyusal tercih ve kırmızı çizgin dahil en kapsamlı eşleştirme.',
  },
]);

/** Modun başlığını, soru sayısını, süresini ve diğer kart alanlarını döndürür. */
export function getTestModeSummary(modeId) {
  return getEntry(TEST_MODES, modeId, 'test modu');
}

export const BUDGET_TIERS = createCatalog([
  {
    id: 'free', label: 'Ücretsiz', rangeLabel: '0 TL', min: 0, max: 0,
    description: 'Ekipman almadan, evdeki veya ücretsiz kaynaklarla başla.',
  },
  {
    id: 'low', label: 'Düşük', rangeLabel: '1–1.500 TL', min: 1, max: 1500,
    description: 'Temel başlangıç seti ve birkaç sarf malzemesi.',
  },
  {
    id: 'medium', label: 'Orta', rangeLabel: '1.501–5.000 TL', min: 1501, max: 5000,
    description: 'Uzun ömürlü başlangıç ekipmanı ve kaliteli temel malzemeler.',
  },
  {
    id: 'high', label: 'Yüksek', rangeLabel: '5.000 TL üzeri', min: 5001, max: Infinity,
    description: 'Kapsamlı set, cihaz veya özel başlangıç ekipmanı.',
  },
  {
    id: 'flexible', label: 'Esnek', rangeLabel: 'Bütçe kısıtı yok', min: 0, max: Infinity,
    description: 'Bütçe kısıtı olmadan en uyumlu hobileri listele.',
  },
]);

export const MONTHLY_BUDGET_TIERS = createCatalog([
  { id: 'none', label: 'Sürekli gider istemiyorum (0 TL)', max: 0 },
  { id: 'low', label: 'Aylık 500 TL’ye kadar', max: 500 },
  { id: 'medium', label: 'Aylık 1.500 TL’ye kadar', max: 1500 },
  { id: 'any', label: 'Fark etmez', max: Infinity },
]);

const MONTHS_TR = Object.freeze([
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
]);

export function formatVerifiedDate(ym) {
  if (typeof ym !== 'string' || !ym.trim()) return 'Tarih belirtilmedi';
  const match = /^(\d{4})-(\d{2})$/.exec(ym.trim());
  if (!match) return ym;
  const monthIndex = Number(match[2]) - 1;
  if (monthIndex < 0 || monthIndex >= MONTHS_TR.length) return ym;
  return `${MONTHS_TR[monthIndex]} ${match[1]}`;
}

const numberTR = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 });
const daysTR = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function validateAmount(amount) {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError('Tutarı sıfır veya daha büyük, sonlu bir sayı olarak gir.');
  }
}

export function getBudgetTier(amount) {
  validateAmount(amount);
  if (amount === 0) return 'free';
  if (amount <= BUDGET_TIERS.low.max) return 'low';
  if (amount <= BUDGET_TIERS.medium.max) return 'medium';
  return 'high';
}

export function formatBudgetRange(tierId) {
  return getEntry(BUDGET_TIERS, tierId, 'bütçe aralığı').rangeLabel;
}

export function formatTL(amount) {
  validateAmount(amount);
  return amount === 0 ? 'Ücretsiz' : `${numberTR.format(amount)} TL`;
}

export const CATEGORIES = createCatalog([
  {
    id: 'craft_making', label: 'El işi ve üretim', shortLabel: 'El işi',
    icon: 'palette', accentColor: '#975339',
    description: 'İplik, kil veya ahşapla çalış. Ellerinden çıkan bir ürüne biçim ver.',
  },
  {
    id: 'mental_focus', label: 'Zihin ve odak', shortLabel: 'Odak',
    icon: 'brain', accentColor: '#65547A',
    description: 'Bir bulmacanın izini sür, yeni bir dil keşfet veya bir strateji dene.',
  },
  {
    id: 'physical_movement', label: 'Spor ve hareket', shortLabel: 'Hareket',
    icon: 'activity', accentColor: '#426744',
    description: 'Evde veya açık havada sana iyi gelen hareket ritmini bul.',
  },
  {
    id: 'digital_creative', label: 'Dijital yaratıcılık', shortLabel: 'Dijital',
    icon: 'monitor', accentColor: '#315E79',
    description: 'Ekranı bir üretim alanına çevir. Çizim, ses veya görüntüyle çalış.',
  },
  {
    id: 'collecting_curation', label: 'Koleksiyon ve seçki', shortLabel: 'Koleksiyon',
    icon: 'layers', accentColor: '#796033',
    description: 'İlgini çeken parçaları bir araya getir ve aralarındaki bağları keşfet.',
  },
]);

export const LOCATION_OPTIONS = Object.freeze([
  Object.freeze({ id: 'indoor_desk', label: 'Çalışma masası', icon: 'monitor' }),
  Object.freeze({ id: 'indoor_room', label: 'Ev / oda', icon: 'home' }),
  Object.freeze({ id: 'outdoor', label: 'Açık hava', icon: 'trees' }),
  Object.freeze({ id: 'specialized_venue', label: 'Özel salon / atölye', icon: 'building' }),
]);

export const LOCATION_OPTIONS_MAP = Object.freeze(Object.fromEntries(
  LOCATION_OPTIONS.map((option) => [option.id, option]),
));

export function getLocationOption(id) {
  return getEntry(LOCATION_OPTIONS_MAP, id, 'mekân');
}

export const DIFFICULTY_LABELS = Object.freeze({
  easy: 'Kolay', medium: 'Orta', hard: 'Zor',
});

export const LEARNING_CURVE_LABELS = Object.freeze({
  gentle: 'Hızlı başlangıç', moderate: 'Adım adım öğrenme', steep: 'Yoğun pratik',
});

export const MESS_LABELS = Object.freeze({
  low: 'Az dağınıklık', medium: 'Biraz toparlama', high: 'Temizlik gerektirir',
});

export const NOISE_LABELS = Object.freeze({
  silent: 'Sessiz', low: 'Hafif sesli', medium: 'Orta sesli', high: 'Yüksek sesli',
});

export const SOCIAL_LABELS = Object.freeze({
  solo: 'Tek başına', group: 'Birlikte', flexible: 'Tek başına veya birlikte',
});

export const MATCH_THRESHOLDS = Object.freeze({
  default: 75, min: 40, max: 90, step: 5, primaryMin: 60, alternativeMin: 40,
});

export const TIME_SIMULATOR_CONFIG = Object.freeze({
  daysPerYear: 365,
  awakeHoursPerDay: 16,
  defaultDailyHours: 4,
  minDailyHours: 1,
  maxDailyHours: 12,
  step: 0.5,
  hobbyShareRatio: 0.2,
  disclaimer: 'Seçenekler bağımsız alternatiflerdir; ekran sürenin yalnızca 5’te 1’ini (günde 48 dakika) tek bir hobiye ayırsaydın:',
  awakeAssumption: 'Günde 16 saat uyanık kalma varsayımına göre hesaplanır.',
});

const { daysPerYear, awakeHoursPerDay, defaultDailyHours, hobbyShareRatio } = TIME_SIMULATOR_CONFIG;
const weeksPerYear = 52;

function formatDailyMinutes(mins) {
  const rounded = Math.round(mins);
  if (rounded < 60) return `${rounded} dakika`;
  const hours = Math.floor(rounded / 60);
  const rem = rounded % 60;
  return rem === 0 ? `${hours} saat` : `${hours} saat ${rem} dakika`;
}

const scenarioDefinitions = [
  {
    id: 'sport', icon: 'activity', label: 'Spor', hoursPerUnit: 1.5, unitText: 'antrenman',
    cadenceMode: 'weekly_count',
    assumption: 'Hazırlık ve antrenman için 1,5 saat varsayılır.',
    note: 'Antrenman süresine ısınma ve soğumayı da katabilirsin.',
  },
  {
    id: 'reading', icon: 'bookOpen', label: 'Okuma', hoursPerUnit: 8, unitText: 'kitap',
    cadenceMode: 'daily_time',
    assumption: 'Bir kitabı ortalama 8 saatte bitirdiğin varsayılır.',
    note: 'Kitabın uzunluğu ve okuma hızın bu tahmini değiştirir.',
  },
  {
    id: 'language', icon: 'globe', label: 'Dil öğrenme', hoursPerUnit: 1, unitText: 'saat pratik',
    cadenceMode: 'daily_time',
    assumption: 'Düzenli pratikle temel-orta düzey iletişim pratiği; ilerleme hızı kişiden kişiye değişir.',
    note: 'Düzenli pratikle temel-orta düzey iletişim pratiği; ilerleme hızı kişiden kişiye değişir.',
  },
  {
    id: 'instrument', icon: 'music', label: 'Enstrüman', hoursPerUnit: 20, unitText: 'başlangıç parçası',
    cadenceMode: 'weekly_hours',
    assumption: 'Bir başlangıç parçası için ortalama 20 saat pratik ayrılır.',
    note: 'Seçtiğin parça, enstrüman ve önceki deneyimin süreyi etkiler.',
  },
  {
    id: 'craft', icon: 'palette', label: 'El işi', hoursPerUnit: 8, unitText: 'el yapımı eser',
    cadenceMode: 'weekly_hours',
    assumption: 'Bir eseri tamamlamak için ortalama 8 saat ayrılır.',
    note: 'Boyut, malzeme ve teknik her işin süresini değiştirir.',
  },
  {
    id: 'baking', icon: 'chefHat', label: 'Mutfak', hoursPerUnit: 2, unitText: 'yeni tarif',
    cadenceMode: 'weekly_count',
    assumption: 'Hazırlık ve pişirme süresiyle her yeni tarif için ortalama 2 saat ayrılır.',
    note: 'Mayalanma ve dinlenme süreleri seçtiğin tarife göre uzayabilir.',
  },
];

/** Kaydırıcının dışında da 0–24 saat aralığındaki kısmi günleri hesaplar. */
export function calculateTimeSimulator(dailyHours = defaultDailyHours) {
  if (!Number.isFinite(dailyHours) || dailyHours < 0 || dailyHours > 24) {
    throw new RangeError('Günlük ekran süreni 0 ile 24 arasında bir sayı olarak gir.');
  }

  const yearlyHours = Math.round(dailyHours * daysPerYear);
  const yearlyDays = +(yearlyHours / 24).toFixed(1);
  const awakePercent = Math.min(100, Math.round((dailyHours / awakeHoursPerDay) * 100));
  const allocatedYearlyHours = Math.round(yearlyHours * hobbyShareRatio);
  const allocatedDailyMinutes = Math.round(dailyHours * 60 * hobbyShareRatio);
  const allocatedWeeklyHours = +(allocatedYearlyHours / weeksPerYear).toFixed(1);
  const screenSharePercent = yearlyHours === 0 ? 0 : Math.round((allocatedYearlyHours / yearlyHours) * 100);
  const remainingHours = Math.max(0, yearlyHours - allocatedYearlyHours);
  const disclaimer = `Seçenekler bağımsız alternatiflerdir; ekran sürenin yalnızca 5’te 1’ini (günde ${formatDailyMinutes(allocatedDailyMinutes)}) tek bir hobiye ayırsaydın:`;

  const scenarios = scenarioDefinitions.map(({ hoursPerUnit, cadenceMode, ...details }) => {
    const count = Math.floor(allocatedYearlyHours / hoursPerUnit);
    let cadence;
    if (cadenceMode === 'daily_time') {
      cadence = `Günde ${formatDailyMinutes(allocatedDailyMinutes)}`;
    } else if (cadenceMode === 'weekly_hours') {
      cadence = `Haftada ${numberTR.format(allocatedWeeklyHours)} saat`;
    } else {
      cadence = `Haftada ~${numberTR.format(+(count / weeksPerYear).toFixed(1))} ${details.unitText}`;
    }
    return {
      ...details,
      cadence,
      targetYearlyHours: allocatedYearlyHours,
      valueText: numberTR.format(count),
      yearlyHoursUsed: allocatedYearlyHours,
      screenSharePercent,
      remainingHours,
      remainingHoursFormatted: numberTR.format(remainingHours),
    };
  });

  return {
    dailyHours,
    yearlyHours,
    yearlyHoursFormatted: numberTR.format(yearlyHours),
    yearlyDays,
    yearlyDaysFormatted: daysTR.format(yearlyDays),
    awakePercent,
    allocatedYearlyHours,
    allocatedDailyMinutes,
    allocatedDailyLabel: formatDailyMinutes(allocatedDailyMinutes),
    allocatedWeeklyHours,
    screenSharePercent,
    disclaimer,
    scenarios,
  };
}
