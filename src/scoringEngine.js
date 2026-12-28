import { BUDGET_TIERS, MONTHLY_BUDGET_TIERS, MATCH_THRESHOLDS, TEST_MODES, formatTL } from './config/appConfig.js';

import { formatHours, scheduleFor } from './schedule.js';

export const BASE_WEIGHTS = Object.freeze({
  interest: 35,
  budget: 20,
  time: 15,
  screenAttitude: 10,
  location: 8,
  physical: 5,
  mess: 4,
  noise: 3,
  sessionLength: 6,
  firstWin: 6,
  monthly: 6,
  storageFootprint: 6,
  mentalState: 8,
  socialStyle: 5,
  portability: 6,
  outputType: 8,
  structureStyle: 5,
  sensoryPreference: 7,
  pacingStyle: 5,
});

const STRONG_FIT = 0.85;
const CEILINGS = Object.freeze({ limits: 79, preferences: 89, exceptional: 97 });

const INTEREST = Object.freeze({
  craft_making: 'tangible_making',
  mental_focus: 'mental_focus',
  physical_movement: 'physical_movement',
  digital_creative: 'digital_making',
  collecting_curation: 'discovery_curation',
  tangible_making: 'tangible_making',
  creativity: 'creativity',
  discovery_curation: 'discovery_curation',
  digital_making: 'digital_making',
  relaxation: 'relaxation',
  social_connection: 'social_connection',
});

const MOTIVATION_LABELS = {
  tangible_making: 'elinle somut bir şey üretmek',
  mental_focus: 'zihnini çalıştırmak',
  creativity: 'yaratıcılığını ifade etmek',
  physical_movement: 'hareket etmek',
  discovery_curation: 'keşfetmek ve koleksiyon yapmak',
  digital_making: 'dijital bir ürün ortaya koymak',
  relaxation: 'rahatlamak',
  social_connection: 'insanlarla bağ kurmak',
};

const CRITERIA = [
  ['interest', 'interest', 'Temel motivasyon'],
  ['budget', 'budgetLimit', 'Başlangıç bütçesi'],
  ['time', 'weeklyHours', 'Haftalık süre'],
  ['screenAttitude', 'screenAttitude', 'Ekran kullanımı'],
  ['location', 'location', 'Çalışma yeri'],
  ['physical', 'physicalIntensity', 'Fiziksel efor'],
  ['mess', 'messTolerance', 'Dağınıklık'],
  ['noise', 'noiseTolerance', 'Ses düzeyi'],
  ['sessionLength', 'sessionLength', 'Oturum süresi'],
  ['firstWin', 'firstWinSpeed', 'İlk sonuç'],
  ['monthly', 'monthlyBudget', 'Aylık bütçe'],
  ['storageFootprint', 'storageFootprint', 'Saklama alanı'],
  ['mentalState', 'mentalState', 'Zihinsel ihtiyaç'],
  ['socialStyle', 'socialStyle', 'Sosyal ortam'],
  ['portability', 'portability', 'Taşınabilirlik'],
  ['outputType', 'outputType', 'Ürün türü'],
  ['structureStyle', 'structureStyle', 'Çalışma düzeni'],
  ['sensoryPreference', 'sensoryPreference', 'Duyusal tercih'],
  ['pacingStyle', 'pacingStyle', 'İlerleme temposu'],
];

const LEVELS = {
  physical: [['sedentary', 'stationary'], ['light', 'low'], ['moderate', 'medium'], ['vigorous', 'intense', 'high', 'active']],
  mess: [['clean', 'none'], ['light', 'low', 'minimal'], ['moderate', 'medium'], ['heavy', 'messy', 'high', 'dust_chemical_heavy']],
  noise: [['silent', 'none'], ['quiet', 'low'], ['moderate', 'medium'], ['loud', 'high']],
  storageFootprint: [['none', 'pocket'], ['small', 'drawer', 'minimal'], ['medium', 'shelf'], ['large', 'dedicated']],
  firstWin: [['immediate', 'first_session', 'same_day'], ['short', 'days'], ['medium', 'weeks'], ['long', 'months']],
  sessionLength: [['short', 'micro'], ['medium', 'standard'], ['long', 'extended']],
};

const LABELS = {
  zero: 'sıfır bütçe', free: 'ücretsiz', low: 'düşük', medium: 'orta',
  high: 'yüksek', none: 'yok', no_screen: 'ekransız', limited_screen: 'sınırlı ekran',
  screen_ok: 'ekran kullanabilirsin', prefer_screen: 'ekranlı', screen_preferred: 'ekranlı dijital üretim',
  indoor_desk: 'çalışma masası', indoor_room: 'ev / oda', indoor: 'kapalı alan', indoor_home: 'ev',
  outdoor: 'açık hava', specialized_venue: 'özel salon / atölye',
  sedentary: 'dingin', light: 'hafif', moderate: 'orta', intense: 'yoğun', active: 'aktif',
  clean: 'temiz', minimal: 'çok az', heavy: 'fazla', dust_chemical_heavy: 'toz / boya / kirli',
  silent: 'sessiz', quiet: 'düşük sesli', loud: 'gürültülü',
  solo: 'tek başına', group: 'grup', hybrid: 'tek başına veya toplulukla', social: 'toplulukla',
  small: 'küçük', large: 'büyük', drawer: 'çekmece', shelf: 'raf', pocket: 'tek çekmece / çanta', box: 'kutu / raf',
  short: 'kısa', micro: 'kısa seans', long: 'uzun', deep: 'derin seans',
  first_session: 'ilk oturum', immediate: 'ilk günden', immediate_day1: 'ilk günden',
  same_day: 'aynı gün', days: 'birkaç gün', short_1_week: '1 hafta',
  weeks: 'birkaç hafta', medium_1_month: '1 ay', months: 'birkaç ay', steep_3_months_plus: '3+ ay', patient: 'sabırlı',
  up_to_200: 'aylık 200 TL’ye kadar', up_to_500: 'aylık 500 TL’ye kadar',
  calm: 'sessizlik ve temizlik', focus: 'odaklanma', zen: 'dinginlik', challenge: 'meydan okuma', creative_spark: 'yaratıcı ifade',
  tangible: 'somut ürün', physical_object: 'somut fiziksel eser', digital: 'dijital ürün', digital_skill: 'dijital ürün / beceri',
  experience_curation: 'deneyim ve koleksiyon',
  structured: 'planlı', precise: 'titiz ve kuralcı', freeform: 'serbest', forgiving: 'hata kaldıran ve serbest',
  portable: 'taşınabilir', fixed: 'evde sabit yer',
  tactile: 'dokunsal', gustatory: 'tat ve koku', visual: 'görsel', intellectual: 'soyut mantık', auditory: 'işitsel',
  steady: 'düzenli', repetitive_flow: 'ritmik tekrar', dynamic_variety: 'yeni senaryolar',
};

function token(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : value;
}

function number(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || !value.trim())) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

function label(value) {
  return LABELS[value] ?? MOTIVATION_LABELS[INTEREST[value]] ?? String(value).replaceAll('_', ' ');
}

const ALL_OPTION_COUNTS = Object.freeze({
  interest: 5,
  location: 4,
  physical: 3,
  mentalState: 3,
  outputType: 3,
  sensoryPreference: 4,
});

function formatTurkishList(items) {
  if (items.length <= 1) return items[0] ?? '';
  if (items.length === 2) return `${items[0]} ve ${items[1]}`;
  return `${items.slice(0, -1).join(', ')} ve ${items.at(-1)}`;
}

function activeCriteria(preferences) {
  return CRITERIA.flatMap(([key, field, title]) => {
    const raw = preferences[field] ?? preferences[key];
    if (Array.isArray(raw)) {
      // Eşit uyumda seçilen alan ve açıklama tıklama sırasına bağlı kalmasın.
      const cleaned = [...new Set(raw.map(token).filter(v => v != null && v !== ''))].sort();
      if (!cleaned.length || cleaned.some(v => v === 'any' || v === 'flexible')) return [];
      if (ALL_OPTION_COUNTS[key] && cleaned.length >= ALL_OPTION_COUNTS[key]) return [];
      if (key === 'mess' && cleaned.includes('heavy')) return [];
      if (['location', 'storageFootprint'].includes(key) && cleaned.includes('dedicated')) return [];
      return [{ key, label: title, choice: cleaned.length === 1 ? cleaned[0] : cleaned, weight: BASE_WEIGHTS[key] }];
    }
    const choice = token(raw);
    if (choice == null || choice === '' || choice === 'any' || choice === 'flexible') return [];
    if (key === 'mess' && choice === 'heavy') return [];
    if (['location', 'storageFootprint'].includes(key) && choice === 'dedicated') return [];
    return [{ key, label: title, choice, weight: BASE_WEIGHTS[key] }];
  });
}

function markers(hobby) {
  const values = [hobby.interest, hobby.category, hobby.category_id, ...(hobby.tags ?? [])];
  return new Set(values.filter(value => typeof value === 'string').map(token));
}

export function inferMotivation(hobby = {}) {
  const tags = markers(hobby);
  const inferred = Object.fromEntries(Object.keys(MOTIVATION_LABELS).map(key => [key, 0]));
  for (const [tag, axis] of Object.entries(INTEREST)) {
    if (tags.has(tag)) inferred[axis] = 0.8;
  }
  for (const axis of Object.keys(inferred)) {
    const explicit = number(hobby.motivation?.[axis]);
    if (explicit !== null) inferred[axis] = clamp(explicit);
  }
  return inferred;
}

function screenRequirement(hobby, tags) {
  if (typeof hobby.requires_screen === 'boolean') return hobby.requires_screen;
  if (tags.has('requires_screen') || tags.has('digital_creative') || tags.has('digital_making')
    || number(hobby.motivation?.digital_making) >= 0.75) return true;
  if (tags.has('no_screen') || tags.has('screen_free')) return false;
  return null;
}

function configuredLimit(tier, fallback) {
  const entry = BUDGET_TIERS?.[tier];
  return number(entry?.max ?? entry?.maxTL ?? entry?.max_tl ?? entry) ?? fallback;
}

const SETUP_LIMITS = {
  zero: 0, free: 0, low: configuredLimit('low', 1500),
  medium: configuredLimit('medium', 5000), high: Infinity,
};

const MONTHLY_LIMITS = Object.freeze({
  none: 0,
  low: MONTHLY_BUDGET_TIERS.low.max,
  medium: MONTHLY_BUDGET_TIERS.medium.max,
  // Geriye dönük localStorage / test uyumluluğu:
  up_to_200: 200,
  up_to_500: 500,
});

const GUSTATORY_RE = /mutfak|kahve|çay|fermant|ekşi maya|tadım|yemek|baharat|çikolata|peynir|parfüm|kokteyl|şarap|turşu|reçel|pasta|kurabiye|ekmek|barista|gastronomi|aroma/i;
const VISUAL_RE = /fotoğraf|resim|çizim|tasarım|grafik|renk|kaligrafi|illüstrasyon|kolaj|origami|seramik|vitray|mozaik|sinema|video|animasyon|estetik|mimari/i;

function difficultyScore(hobby) {
  const diff = token(hobby?.difficulty);
  if (diff === 'zor' || diff === 'hard') return 1.0;
  if (diff === 'orta' || diff === 'medium') return 0.65;
  if (diff === 'kolay' || diff === 'easy') return 0.35;
  return 0.5;
}

function hobbyText(hobby) {
  return `${hobby?.name ?? ''} ${hobby?.categoryNameTr ?? ''} ${(hobby?.tags ?? []).join(' ')}`;
}

function budgetLimit(choice, monthly = false) {
  if (!monthly) return SETUP_LIMITS[choice] ?? number(choice);
  if (Object.hasOwn(MONTHLY_LIMITS, choice)) return MONTHLY_LIMITS[choice];
  const configured = BUDGET_TIERS?.monthly?.[choice];
  return number(configured?.max ?? configured) ?? SETUP_LIMITS[choice] ?? number(choice);
}

function prices(hobby) {
  let setup = number(hobby.budget?.initial_setup_min);
  if (setup === null && Array.isArray(hobby.starter_kit)) {
    const mandatory = hobby.starter_kit.filter(item => item.is_mandatory === true);
    if (mandatory.length && mandatory.every(item => number(item.approx_cost) !== null)) {
      setup = mandatory.reduce((sum, item) => sum + number(item.approx_cost), 0);
    }
  }
  return { setup, monthly: number(hobby.budget?.monthly_recurring_min) };
}

function ordinalFit(key, choice, fact) {
  const levels = LEVELS[key];
  const target = levels.findIndex(level => level.includes(choice));
  const actual = levels.findIndex(level => level.includes(token(fact)));
  if (target < 0 || actual < 0) return null;
  const distance = key === 'physical' ? Math.abs(actual - target) : Math.max(0, actual - target);
  return [1, 0.72, 0.35, 0.1][distance] ?? 0;
}

function result(fit, fact, reason = '') {
  return { fit, fact, reason };
}

function genericFit(choice, fact) {
  const values = (Array.isArray(fact) ? fact : [fact]).filter(value => value != null && value !== '');
  if (!values.length) return result(null, '');
  return result(values.some(value => token(value) === choice) ? 1 : 0.25, values.map(label).join(', '));
}

const LIMITS = {
  budget: { tolerance: 10, title: 'Başlangıç maliyeti' },
  monthly: { tolerance: 10, title: 'Aylık gider' },
  time: { tolerance: 25, title: 'Haftalık süre' },
};

// Sınıra kadar %100 → %90. Sınırın üstünde aynı noktadan kesintisiz azalır.
function scoreLimit(key, required, limit) {
  if (required === null || limit === null) return result(null, '');
  const format = key === 'time' ? formatHours : value => value ? formatTL(value) : '0 TL';
  const { title, tolerance } = LIMITS[key];
  const fact = key === 'time'
    ? `Haftada en az ${format(required)} gerekiyor.`
    : `${title} en az ${format(required)}.`;
  if (required <= limit) {
    const fit = limit ? 1 - 0.1 * (required / limit) : 1;
    const reason = key === 'time'
      ? `Haftada ${format(required)} ayırman yeterli.`
      : required === 0
        ? (key === 'monthly' ? 'Düzenli aylık gider yok.' : 'Başlangıç için para harcaman gerekmiyor.')
        : key === 'monthly'
          ? `Aylık ${format(required)} gider bütçene uyuyor.`
          : `${format(required)} başlangıç maliyeti bütçene uyuyor.`;
    return result(fit, fact, reason);
  }

  const excess = required - limit;
  const message = key === 'time'
    ? `Haftada ${format(excess)} daha gerekiyor (en az ${format(required)}).`
    : `${title} bütçeni ${format(excess)} aşıyor (en az ${format(required)}).`;
  return {
    ...result(0.9 * limit / required, fact),
    overrun: {
      message,
      ratio: limit ? excess / limit : 1,
      beyondTolerance: excess * 100 > limit * tolerance,
    },
  };
}

function scoreCriterion(key, choice, c) {
  if (Array.isArray(choice) && choice.length > 1) {
    if (key === 'interest') {
      const axes = [...new Set(choice.map(v => INTEREST[v]).filter(Boolean))];
      if (!axes.length) return result(null, '');
      const fits = axes.map(axis => ({ axis, fit: c.motivation[axis] }));
      const best = fits.reduce((a, b) => (b.fit > a.fit ? b : a));
      const avgFit = fits.reduce((sum, item) => sum + item.fit, 0) / fits.length;
      const fit = clamp(best.fit * 0.85 + avgFit * 0.15);
      const matched = fits.filter(item => item.fit >= 0.65).map(item => MOTIVATION_LABELS[item.axis]);
      const wishes = formatTurkishList(matched.length ? matched : [MOTIVATION_LABELS[best.axis]]);
      const name = c.hobby.name ?? c.hobby.title ?? 'Bu hobi';
      return result(fit,
        `Bu hobide en yüksek uyum “${MOTIVATION_LABELS[best.axis]}” (%${Math.round(best.fit * 100)}).`,
        `${name}, ${wishes} isteğine uygun.`);
    }
    const evaluations = choice.map(item => ({ ...scoreCriterion(key, item, c), matchedChoice: item }))
      .filter(item => item.fit !== null);
    if (!evaluations.length) return result(null, '');
    return evaluations.reduce((a, b) => (b.fit > a.fit ? b : a));
  }
  const { hobby, motivation, screen, monthly, env, time, tags } = c;
  switch (key) {
    case 'interest': {
      const axis = INTEREST[choice];
      if (!axis) return result(null, '');
      const fit = motivation[axis];
      const wish = MOTIVATION_LABELS[axis];
      const name = hobby.name ?? hobby.title ?? 'Bu hobi';
      return result(fit, `Bu hobide “${wish}” uyumu %${Math.round(fit * 100)}.`,
        `${name}, ${wish} isteğine uygun.`);
    }
    case 'budget':
      return scoreLimit(key, c.setup, budgetLimit(choice));
    case 'monthly':
      return scoreLimit(key, monthly, budgetLimit(choice, true));
    case 'time': {
      const hours = number(c.schedule.hours);
      const limit = number(choice);
      // En sağdaki “6+ saat” seçeneği bir üst sınır belirtmez.
      return scoreLimit(key, hours, limit >= 6 ? Math.max(limit, hours) : limit);
    }
    case 'screenAttitude': {
      if (screen === null) return result(null, '');
      const fits = {
        no_screen: screen ? 0 : 1, limited_screen: screen ? 0.4 : 1,
        prefer_screen: screen ? 1 : 0.35, screen_preferred: screen ? 1 : 0.35,
        screen_ok: 1,
      };
      return result(fits[choice] ?? null, screen
        ? 'Düzenli ekran kullanman gerekiyor.' : 'Ekran kullanman gerekmiyor.');
    }
    case 'location':
      return result(env.location == null ? null : token(env.location) === choice ? 1 : 0.3,
        env.location == null ? '' : `Çalışma yeri ${label(env.location)}.`,
        choice === 'indoor_desk' && env.location === choice ? 'Çalışma masanda rahatlıkla yapabilirsin.' : '');
    case 'firstWin': {
      const raw = token(time.learning_curve_to_first_win);
      if (raw === 'immediate_day1' || raw === 'short_1_week') {
        if (['immediate', 'immediate_day1', 'first_session', 'same_day'].includes(choice)) {
          return result(raw === 'immediate_day1' ? 1.0 : 0.58, label(raw),
            raw === 'immediate_day1' ? 'İlk oturumda somut bir sonuç alabilirsin.' : '');
        }
        if (choice === 'patient') {
          return result(raw === 'short_1_week' ? 1.0 : 0.84, label(raw));
        }
      }
      if (raw == null) return result(null, '');
      return result(ordinalFit(key, choice, raw) ?? (raw === choice ? 1 : null), label(raw));
    }
    case 'sessionLength': {
      const overhead = number(time.prep_cleanup_overhead_minutes) ?? 10;
      const { longest } = c.schedule;
      const hours = c.schedule.hours ?? 2;
      if (choice === 'micro' || choice === 'short') {
        const fit = clamp(1 - Math.max(0, overhead - 5) / 35 - Math.max(0, (hours - 2) * 0.14));
        if (longest) return result(longest > 30 ? Math.min(0.7, 30 / longest) : 1,
          `Programdaki en uzun gün ${longest} dk.`);
        return result(fit, `Hazırlık ${overhead} dk, haftada en az ${formatHours(hours)}.`);
      }
      if (choice === 'deep' || choice === 'long') {
        if (longest) return result(longest >= 60 ? 1 : Math.min(0.7, longest / 60),
          `Programdaki en uzun gün ${longest} dk.`);
        const depth = Math.max(motivation.tangible_making, motivation.mental_focus, motivation.creativity);
        const fit = clamp(0.55 + Math.min(0.28, (hours - 1) * 0.09) + 0.17 * depth);
        return result(fit, `Derinleşme odaklı, haftada en az ${formatHours(hours)}.`);
      }
      return result(null, '');
    }
    case 'storageFootprint': {
      const mandatoryCount = Array.isArray(hobby.starter_kit)
        ? hobby.starter_kit.filter(item => item.is_mandatory).length
        : 1;
      const setup = c.setup ?? 0;
      if (['pocket', 'none', 'small', 'drawer'].includes(choice)) {
        const fit = clamp(1
          - (setup > 500 ? Math.min(0.35, (setup - 500) / BUDGET_TIERS.medium.max) : 0)
          - (env.mess_level === 'dust_chemical_heavy' ? 0.35 : env.mess_level === 'moderate' ? 0.12 : 0)
          - (env.location === 'specialized_venue' ? 0.35 : 0)
          - Math.max(0, mandatoryCount - 2) * 0.08);
        return result(fit, `Başlangıç ekipmanı: ${mandatoryCount} zorunlu parça, ${label(env.mess_level ?? 'clean')}.`);
      }
      if (['box', 'medium', 'shelf'].includes(choice)) {
        const fit = clamp(1
          - (setup > 2000 ? 0.25 : 0)
          - (env.mess_level === 'dust_chemical_heavy' ? 0.22 : 0)
          - (env.location === 'specialized_venue' ? 0.15 : 0));
        return result(fit, `Orta boy raf/kutu için uygun (${mandatoryCount} zorunlu parça).`);
      }
      return result(null, '');
    }
    case 'noise':
    case 'mess':
    case 'physical': {
      const facts = {
        noise: env.noise_level, mess: env.mess_level,
        physical: hobby.physical_intensity ?? env.physical_intensity ?? hobby.physicalIntensity
          ?? (motivation.physical_movement <= 0.25 ? 'sedentary' : motivation.physical_movement <= 0.6 ? 'light' : 'active'),
      };
      const fact = facts[key];
      if (fact == null) return result(null, '');
      return result(ordinalFit(key, choice, fact) ?? (token(fact) === choice ? 1 : null), label(fact));
    }
    case 'mentalState': {
      let fit = null;
      if (choice === 'zen' || choice === 'calm') {
        fit = clamp(0.70 * motivation.relaxation + 0.30 * (1 - motivation.physical_movement));
      } else if (choice === 'challenge' || choice === 'focus') {
        fit = clamp(0.75 * motivation.mental_focus + 0.25 * difficultyScore(hobby));
      } else if (choice === 'creative_spark' || choice === 'creative') {
        fit = clamp(0.75 * motivation.creativity + 0.25 * Math.max(motivation.tangible_making, motivation.digital_making));
      }
      return fit === null
        ? result(null, '')
        : result(fit, `Bu hobinin zihinsel profili “${label(choice)}” ile %${Math.round(fit * 100)} uyumlu.`);
    }
    case 'portability': {
      const overhead = number(time.prep_cleanup_overhead_minutes) ?? 10;
      const setup = c.setup ?? 0;
      if (choice === 'portable') {
        const fit = clamp(1
          - (env.location === 'specialized_venue' ? 0.65 : env.location === 'indoor_room' ? 0.28 : 0)
          - (env.mess_level === 'dust_chemical_heavy' ? 0.35 : env.mess_level === 'moderate' ? 0.12 : 0)
          - Math.min(0.22, (overhead / 45) * 0.22)
          - (setup > 1200 ? 0.12 : 0));
        return result(fit, `${label(env.location ?? 'indoor_desk')}, hazırlık ${overhead} dk.`);
      }
      if (choice === 'fixed') {
        const place = token(env.location);
        if (!place) return result(null, '');
        const atHome = ['indoor_desk', 'indoor_room', 'indoor_home'].includes(place);
        return result(atHome ? 1 : 0.65, `Çalışma yeri ${label(place)}.`);
      }
      return result(null, '');
    }
    case 'outputType': {
      let fit = null;
      if (choice === 'physical_object' || choice === 'tangible') {
        fit = clamp(0.70 * motivation.tangible_making + 0.30 * (hobby.category === 'craft_making' ? 1 : motivation.creativity));
      } else if (choice === 'digital_skill' || choice === 'digital') {
        fit = clamp(0.75 * motivation.digital_making + 0.25 * (screen ? 1 : 0));
      } else if (choice === 'experience_curation') {
        fit = clamp(0.70 * motivation.discovery_curation + 0.30 * Math.max(motivation.relaxation, motivation.social_connection));
      }
      return fit === null
        ? result(null, '')
        : result(fit, `“${label(choice)}” çıktısıyla %${Math.round(fit * 100)} uyumlu.`);
    }
    case 'structureStyle': {
      const diff = difficultyScore(hobby);
      let fit = null;
      if (choice === 'forgiving' || choice === 'freeform') {
        fit = clamp(0.45 * (1 - diff * 0.65)
          + 0.35 * Math.max(motivation.relaxation, motivation.creativity)
          + 0.20 * (time.learning_curve_to_first_win === 'immediate_day1' ? 1 : 0.5));
      } else if (choice === 'precise' || choice === 'structured') {
        fit = clamp(0.40 * diff
          + 0.40 * Math.max(motivation.mental_focus, motivation.digital_making)
          + 0.20 * motivation.tangible_making);
      }
      return fit === null
        ? result(null, '')
        : result(fit, `Zorluk: ${hobby.difficulty ?? 'Orta'}, çalışma yapısı “${label(choice)}” ile %${Math.round(fit * 100)} uyumlu.`);
    }
    case 'sensoryPreference': {
      const text = hobbyText(hobby);
      let fit = null;
      if (choice === 'tactile') {
        fit = clamp(0.65 * motivation.tangible_making + 0.35 * (hobby.category === 'craft_making' ? 0.95 : env.mess_level !== 'clean' ? 0.8 : 0.3));
      } else if (choice === 'gustatory') {
        fit = GUSTATORY_RE.test(text) ? 0.96 : clamp(0.15 + 0.20 * motivation.discovery_curation);
      } else if (choice === 'visual') {
        fit = clamp(0.55 * motivation.creativity
          + 0.25 * (VISUAL_RE.test(text) ? 1 : motivation.discovery_curation)
          + 0.20 * Math.max(motivation.digital_making, motivation.tangible_making));
      } else if (choice === 'intellectual') {
        fit = clamp(0.75 * motivation.mental_focus + 0.25 * motivation.digital_making);
      }
      return fit === null
        ? result(null, '')
        : result(fit, `“${label(choice)}” duyusal profiliyle %${Math.round(fit * 100)} uyumlu.`);
    }
    case 'pacingStyle': {
      let fit = null;
      if (choice === 'repetitive_flow' || choice === 'steady') {
        fit = clamp(0.55 * motivation.relaxation + 0.45 * Math.max(motivation.tangible_making, motivation.physical_movement));
      } else if (choice === 'dynamic_variety') {
        fit = clamp(0.55 * motivation.discovery_curation + 0.45 * Math.max(motivation.creativity, motivation.mental_focus));
      }
      return fit === null
        ? result(null, '')
        : result(fit, `“${label(choice)}” temposuyla %${Math.round(fit * 100)} uyumlu.`);
    }
    case 'socialStyle': {
      const style = token(env.social_dynamic ?? hobby.social_dynamic ?? hobby.socialStyle);
      if (style === 'hybrid') return result(0.9, label(style));
      if (style != null) return genericFit(choice, style === 'group' ? 'social' : style);
      if (tags.has(`social_dynamic:${choice}`) || tags.has(choice)) return result(1, label(choice));
      return result(null, '');
    }
    default:
      return result(null, '');
  }
}

function describe(criterion, evaluation) {
  const { key, choice, weight } = criterion;
  const known = evaluation.fit !== null;
  const fit = known ? clamp(evaluation.fit) : null;
  const overrun = evaluation.overrun;
  const limit = key === 'budget' || key === 'monthly' ? budgetLimit(choice, key === 'monthly') : null;
  const userChoiceLabel = key === 'time' ? `haftada ${choice} saat`
    : Number.isFinite(limit) ? formatTL(limit)
    : Array.isArray(choice) ? choice.map(label).join(', ') : label(choice);
  const hobbyFact = evaluation.fact || 'Bu özellik için yeterli bilgi yok.';
  const status = !known ? 'unknown' : overrun ? 'overrun'
    : fit >= 0.75 ? 'match' : fit < 0.5 ? 'mismatch' : 'partial';
  const reason = status === 'match'
    ? evaluation.reason || `${criterion.label} tercihinle uyumlu (${userChoiceLabel}). Hobi bilgisi: ${hobbyFact}`
    : '';
  const caveat = overrun?.message ?? (!known ? `${criterion.label} için yeterli bilgi yok.`
    : fit < 0.75 ? `${criterion.label} tercihin “${userChoiceLabel}”. Hobi bilgisi: ${hobbyFact}` : '');
  return { key, label: criterion.label, fit, known, weight, overrun,
    userChoiceLabel, hobbyFact, status, reason, caveat };
}

const PRIORITIES = {
  ...Object.fromEntries(CRITERIA.flatMap(([key, field]) => [[token(key), [key]], [token(field), [key]]])),
  time: ['time', 'sessionLength'], calm: ['noise', 'mess'], budget: ['budget', 'monthly'], cost: ['budget', 'monthly'],
  screen: ['screenAttitude'], no_screen: ['screenAttitude'], space: ['location'], cleanliness: ['mess'],
};

function priorityRequirements(choices) {
  const missing = {};
  if (!choices.has('interest')) missing.interest = 'Önce bir ilgi alanı seç.';
  if (!choices.has('location')) missing.location = 'Önce bir çalışma yeri seç.';
  if (!Number.isFinite(budgetLimit(choices.get('budget'))) && !Number.isFinite(budgetLimit(choices.get('monthly'), true))) {
    missing.budget = 'Önce başlangıç veya aylık bütçe sınırı belirle.';
  }
  const hours = number(choices.get('time'));
  if ((hours === null || hours >= 6) && !choices.has('sessionLength')) {
    missing.time = 'Önce haftalık üst sınır veya oturum süresi seç.';
  }
  return missing;
}

export function getMissingPriorityAnswers(preferences = {}) {
  return priorityRequirements(new Map(activeCriteria(preferences).map(c => [c.key, c.choice])));
}

function prepareProfile(preferences) {
  const criteria = activeCriteria(preferences);
  const choices = new Map(criteria.map(c => [c.key, c.choice]));
  const priorities = new Set([preferences.priority].flat().map(token).filter(p => Object.hasOwn(PRIORITIES, p)));
  const required = new Set([...priorities].flatMap(p => PRIORITIES[p]));
  if (budgetLimit(choices.get('budget')) === 0) required.add('budget');
  if (budgetLimit(choices.get('monthly'), true) === 0) required.add('monthly');
  if (choices.get('mess') === 'clean') required.add('mess');
  const noScreen = choices.get('screenAttitude') === 'no_screen' || priorities.has('no_screen');
  if (noScreen) required.delete('screenAttitude');

  // Kırmızı çizgi tek başına puan kazandırmaz. Nötr bırakılan soruları yalnızca elemede denetle.
  const filters = [];
  const enforce = (key, choice) => {
    if (choices.get(key) === choice) return;
    required.delete(key);
    const [, , label] = CRITERIA.find(([id]) => id === key);
    filters.push({ key, choice, label });
  };
  if (priorities.has('calm')) {
    if (!choices.has('noise')) enforce('noise', 'silent');
    if (!choices.has('mess')) enforce('mess', 'clean');
  }
  if (priorities.has('firstwin')) enforce('firstWin', 'immediate');
  if (priorities.has('portability')) enforce('portability', 'portable');

  const missing = Object.entries(priorityRequirements(choices))
    .filter(([key]) => priorities.has(key)).map(([, message]) => message);
  const filterOnly = !criteria.length && !missing.length && (noScreen || filters.length > 0);
  return { criteria, choices, required, filters, noScreen, missing, filterOnly };
}

function violationsFor(context, details, profile) {
  const violations = [...profile.missing];
  if (profile.noScreen && context.screen !== false) {
    violations.push(context.screen ? 'Bu hobi ekran gerektiriyor.' : 'Ekransız yapılabileceği doğrulanamadı.');
  }
  const checks = details.filter(d => profile.required.has(d.key));
  for (const filter of profile.filters) {
    checks.push(describe(filter, scoreCriterion(filter.key, filter.choice, context)));
  }
  for (const detail of checks) {
    if (!detail.known || detail.overrun || detail.fit < 0.75) {
      violations.push(`${detail.label} kırmızı çizgin. ${detail.caveat || detail.hobbyFact}`);
    }
  }
  return violations;
}

function assess(hobby, profile) {
  const { criteria, choices } = profile;
  const tags = markers(hobby);
  const context = {
    hobby, tags, motivation: inferMotivation(hobby), screen: screenRequirement(hobby, tags),
    choices,
    schedule: scheduleFor(hobby), time: hobby.time_commitment ?? {}, env: hobby.environment ?? {}, ...prices(hobby),
  };
  const details = criteria.map(criterion => {
    const { key, choice } = criterion;
    const evaluation = scoreCriterion(key, choice, context);
    const selected = evaluation.matchedChoice ?? choice;
    const area = evidenceArea(key, selected, context);
    return { ...describe(criterion, evaluation), area };
  });
  const violations = violationsFor(context, details, profile);
  return { details, violations, choices };
}

export function isHardConstraintViolated(hobby, userPreferences = {}) {
  return assess(hobby, prepareProfile(userPreferences)).violations.length > 0;
}

// Aynı hobi özelliğinden türetilen yanıtları ikinci bir kanıt sayma.
const PREFERENCE_AXES = {
  outputType: {
    physical_object: 'tangible_making', tangible: 'tangible_making',
    digital_skill: 'digital_making', digital: 'digital_making',
    experience_curation: 'discovery_curation',
  },
  sensoryPreference: { tactile: 'tangible_making', intellectual: 'mental_focus', visual: 'creativity' },
  mentalState: {
    zen: 'relaxation', calm: 'relaxation', challenge: 'mental_focus', focus: 'mental_focus',
    creative_spark: 'creativity', creative: 'creativity',
  },
  screenAttitude: { screen_preferred: 'digital_making', prefer_screen: 'digital_making' },
};

function evidenceArea(key, choice, context) {
  // Sabit yer uyumu yalnızca mekândan türetilir. Taşınabilirlikte ek bilgiler de kullanılır.
  if (key === 'portability' && choice === 'fixed') return 'location';
  let axis = PREFERENCE_AXES[key]?.[choice];
  if (key === 'physical') {
    const { hobby, env } = context;
    if ((hobby.physical_intensity ?? env.physical_intensity ?? hobby.physicalIntensity) == null) {
      axis = 'physical_movement';
    }
  }
  if (!axis) return key;
  const goals = [context.choices.get('interest')].flat();
  return goals.some(goal => INTEREST[goal] === axis) ? 'interest' : axis;
}

const CONSTRAINT_AREAS = new Set([
  'budget', 'monthly', 'time', 'storageFootprint', 'mess', 'noise', 'screenAttitude',
]);

function isIndependentPreference(area, choices) {
  // Tahmini efor ve yalnızca bir üst sınırı doğrulayan alanlar tavanı yükseltmez.
  if (area === 'physical_movement') return false;
  if (area === 'noise') return choices.get('noise') === 'silent';
  return !CONSTRAINT_AREAS.has(area);
}

function groupedFit(details, choices) {
  const groups = new Map();
  for (const item of details) {
    if (!item.known) continue;
    const group = groups.get(item.area) ?? { weight: 0, total: 0, earned: 0 };
    group.weight = Math.max(group.weight, item.weight);
    group.total += item.weight;
    group.earned += item.fit * item.weight;
    groups.set(item.area, group);
  }

  let weightSum = 0;
  let squaredGap = 0;
  const strongAreas = [];
  for (const [area, group] of groups) {
    const fit = group.earned / group.total;
    weightSum += group.weight;
    squaredGap += group.weight * (1 - fit) ** 2;
    if (fit >= STRONG_FIT && isIndependentPreference(area, choices)) strongAreas.push(area);
  }

  // Puan payları, aynı alandaki yanıtlar arasında paylaşılan etkin ağırlıklardır.
  for (const item of details) {
    const group = groups.get(item.area);
    const weight = item.known ? group.weight * item.weight / group.total : 0;
    item.contributionPercent = weightSum ? 100 * weight / weightSum : 0;
  }
  const fit = weightSum ? 1 - Math.sqrt(squaredGap / weightSum) : 0;
  return { fit, strongAreas, hasData: weightSum > 0 };
}

function scoreCeiling(details, strongAreas, motivationFit, overruns) {
  if (!details.some(d => d.known && !CONSTRAINT_AREAS.has(d.area))) return CEILINGS.limits;
  const exceptional = motivationFit >= STRONG_FIT && strongAreas.includes('interest')
    && strongAreas.length >= 3 && !overruns.length;
  return exceptional ? CEILINGS.exceptional : CEILINGS.preferences;
}

function scoreHobby(hobby, profile, threshold) {
  const { details, violations, choices } = assess(hobby, profile);
  const { fit, strongAreas, hasData } = groupedFit(details, choices);
  const overruns = details.filter(item => item.overrun)
    .sort((a, b) => Number(b.overrun.beyondTolerance) - Number(a.overrun.beyondTolerance)
      || b.overrun.ratio - a.overrun.ratio);
  const alternativeOnly = overruns.some(item => item.overrun.beyondTolerance);
  const coreMotivationFit = details.find(item => item.key === 'interest')?.fit ?? null;
  const isCoreMotivationMismatch = coreMotivationFit !== null && coreMotivationFit < 0.45;
  const ceiling = scoreCeiling(details, strongAreas, coreMotivationFit, overruns);
  const score = fit * ceiling;
  const matchPercentage = Math.round(score);
  const floor = Math.max(MATCH_THRESHOLDS.min, threshold - 20);
  let group = profile.filterOnly && !violations.length ? 'eligible' : 'excluded';
  if (hasData && !violations.length) {
    if (matchPercentage >= threshold && !alternativeOnly) group = 'primary';
    else if (matchPercentage >= floor) group = 'alternative';
  }
  const caveats = [...overruns, ...details].map(item => item.caveat).filter(Boolean);
  return {
    ...hobby, score, matchPercentage, group, ceiling, strongAreas, alternativeOnly,
    scoreBreakdown: Object.fromEntries(details.map(item => [item.key, item])),
    reasons: details.map(item => item.reason).filter(Boolean),
    caveats: [...new Set([...violations, ...caveats])],
    hardViolations: violations, criterionDetails: details, coreMotivationFit, isCoreMotivationMismatch,
  };
}

export function evaluateHobbyRecommendations(hobbies = [], userPreferences = {}, mode = 'quick', options = {}) {
  const selectedMode = Object.hasOwn(TEST_MODES, mode) ? mode : 'quick';
  const preferences = userPreferences ?? {};
  const profile = prepareProfile(preferences);
  const threshold = Math.min(100, number(options?.threshold) ?? MATCH_THRESHOLDS.default);
  const rank = { primary: 0, eligible: 0, alternative: 1, excluded: 2 };
  const allScored = hobbies.map(hobby =>
    scoreHobby(hobby, profile, threshold));
  allScored.sort((a, b) => rank[a.group] - rank[b.group] || b.score - a.score);
  const primaryMatches = allScored.filter(item => item.group === 'primary');
  const alternativeMatches = allScored.filter(item => item.group === 'alternative');
  const filteredMatches = allScored.filter(item => item.group === 'eligible');
  const interest = profile.choices.get('interest');
  const firstInterest = Array.isArray(interest) ? interest[0] : interest;
  return {
    primaryMatches, alternativeMatches, filteredMatches, filterOnly: profile.filterOnly,
    excludedCount: allScored.length - primaryMatches.length - alternativeMatches.length - filteredMatches.length,
    allScored, activeCriteriaCount: profile.criteria.length,
    meta: {
      mode: selectedMode, threshold, totalEvaluated: allScored.length,
      maxCeiling: allScored.reduce((max, h) =>
        h.hardViolations.length || h.alternativeOnly ? max : Math.max(max, h.ceiling), 0),
      coreMotivation: INTEREST[firstInterest] ?? null,
    },
  };
}

export function calculateHobbyScores(hobbies = [], userPreferences = {}, mode = 'quick') {
  return evaluateHobbyRecommendations(hobbies, userPreferences, mode).allScored;
}
