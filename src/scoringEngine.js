import { BUDGET_TIERS, MATCH_THRESHOLDS, formatTL } from './config/appConfig.js';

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

export const MODE_PROFILES = Object.freeze({
  quick: Object.freeze({ blend: 0.25, exponent: 1, maxScore: 94 }),
  balanced: Object.freeze({ blend: 0.30, exponent: 1, maxScore: 96 }),
  detailed: Object.freeze({ blend: 0.35, exponent: 1, maxScore: 97 }),
});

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
  mess: [['clean', 'none'], ['light', 'low', 'minimal'], ['moderate', 'medium'], ['heavy', 'messy', 'high']],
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
  portable: 'taşınabilir', fixed: 'sabit yer',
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
      const cleaned = [...new Set(raw.map(token).filter(v => v != null && v !== ''))];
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
  zero: 0, free: 0, low: configuredLimit('low', 800),
  medium: configuredLimit('medium', 2500), high: Infinity,
};

const MONTHLY_LIMITS = Object.freeze({
  none: 0,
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

function withinLimit(required, limit) {
  if (required === null || limit === null) return null;
  return required <= limit ? 1 : clamp(limit / required);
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

function scoreBudget(context, choice) {
  const { setup, monthly, choices } = context;
  const limit = budgetLimit(choice);
  let fit = null;
  if (setup !== null && limit !== null) {
    if (setup <= limit) {
      fit = limit === 0
        ? ((monthly ?? 0) === 0 ? 1.0 : 0.94)
        : clamp(0.88 + 0.12 * (1 - (setup / limit) * 0.85));
    } else {
      fit = clamp(limit / setup);
    }
  }
  let fact = setup === null ? '' : `Başlangıç maliyeti en az ${formatTL(setup)}.`;
  if (['zero', 'low'].includes(choice) && !choices.has('monthly') && monthly !== null) {
    const recurringFit = withinLimit(monthly, limit);
    if (fit !== null) fit = Math.min(fit, recurringFit);
    fact += ` Aylık gider en az ${formatTL(monthly)}.`;
  }
  return result(fit, fact.trim(), setup === 0
    ? 'Başlangıç için para harcaman gerekmiyor.'
    : `Başlangıç bütçen bu hobinin asgari maliyetini karşılıyor.`);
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
    const evaluations = choice.map(item => scoreCriterion(key, item, c)).filter(item => item.fit !== null);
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
      return scoreBudget(c, choice);
    case 'monthly': {
      const mLimit = budgetLimit(choice, true);
      let fit = null;
      if (monthly !== null && mLimit !== null) {
        if (monthly <= mLimit) {
          fit = mLimit === 0 ? 1.0 : clamp(0.88 + 0.12 * (1 - (monthly / mLimit) * 0.85));
        } else {
          fit = clamp(mLimit / monthly);
        }
      }
      return result(fit,
        monthly === null ? '' : `Aylık gider en az ${formatTL(monthly)}.`,
        monthly === 0 ? 'Düzenli bir aylık harcama yapman gerekmiyor.' : '');
    }
    case 'time': {
      const hours = number(time.min_hours_weekly);
      const limit = number(choice);
      const overhead = number(time.prep_cleanup_overhead_minutes) ?? 10;
      let fit = null;
      if (hours !== null && limit !== null) {
        if (limit >= 6) {
          fit = clamp(0.95 - Math.min(0.05, overhead / 300) - (hours > 10 ? 0.06 : 0));
        } else {
          fit = hours <= limit
            ? clamp(0.86 + 0.14 * (1 - (hours / limit) * 0.65) - Math.min(0.05, overhead / 300))
            : clamp(limit / hours);
        }
      }
      return result(fit,
        hours === null ? '' : `Haftada en az ${hours} saat ayırman gerekiyor.`);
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
      const hours = number(time.min_hours_weekly) ?? 2;
      if (choice === 'micro' || choice === 'short') {
        const fit = clamp(1 - Math.max(0, overhead - 5) / 35 - Math.max(0, (hours - 2) * 0.14));
        return result(fit, `Hazırlık ${overhead} dk, haftada en az ${hours} saat.`);
      }
      if (choice === 'deep' || choice === 'long') {
        const depth = Math.max(motivation.tangible_making, motivation.mental_focus, motivation.creativity);
        const fit = clamp(0.55 + Math.min(0.28, (hours - 1) * 0.09) + 0.17 * depth);
        return result(fit, `Derinleşme odaklı; haftada en az ${hours} saat.`);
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
          - (setup > 300 ? Math.min(0.35, (setup - 300) / 2500) : 0)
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
        return result(env.location === 'outdoor' ? 0.65 : 1.0,
          `Sabit çalışma düzenine uygun (${label(env.location ?? 'indoor_room')}).`);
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
    default: {
      const fields = { socialStyle: 'social_dynamic' };
      const field = fields[key];
      const fact = field ? (env[field] ?? hobby[field] ?? hobby[key]) : null;
      if (fact != null) return genericFit(choice, fact);
      if (field && (tags.has(`${field}:${choice}`) || tags.has(choice))) return result(1, label(choice));
      return result(null, '');
    }
  }
}

function describe(criterion, evaluation) {
  const { key, choice, weight } = criterion;
  const known = evaluation.fit !== null;
  const fit = known ? clamp(evaluation.fit) : 0.5;
  const userChoiceLabel = key === 'time'
    ? `haftada ${choice} saat`
    : Array.isArray(choice) ? choice.map(label).join(', ') : label(choice);
  const hobbyFact = evaluation.fact || 'Bu özellik için yeterli bilgi yok.';
  const status = fit >= 0.75 ? 'match' : fit < 0.5 ? 'mismatch' : 'partial';
  const reason = status === 'match'
    ? evaluation.reason || `${criterion.label} tercihinle uyumlu (${userChoiceLabel}). Hobi bilgisi: ${hobbyFact}`
    : '';
  const caveat = fit < 0.65
    ? `${criterion.label} için tercihin “${userChoiceLabel}”. ${known ? `Hobi bilgisi: ${hobbyFact}` : hobbyFact}`
    : '';
  return { key, label: criterion.label, fit, known, weight, contribution: weight * fit,
    userChoiceLabel, hobbyFact, status, reason, caveat };
}

const PRIORITIES = {
  calm: ['noise'], budget: ['budget'], cost: ['budget'], time: ['time'],
  screen: ['screenAttitude'], no_screen: ['screenAttitude'], space: ['location'], cleanliness: ['mess'],
  ...Object.fromEntries(CRITERIA.map(([key]) => [key, [key]])),
  ...Object.fromEntries(CRITERIA.map(([key, field]) => [field, [key]])),
};

function violationsFor(context, details, priority) {
  const { choices, setup, monthly, screen, env } = context;
  const violations = new Map();
  const priorityList = (Array.isArray(priority) ? priority : [priority]).map(token).filter(Boolean);
  const budget = choices.get('budget');
  if (setup !== null && budget != null && setup > (budgetLimit(budget) ?? Infinity)) {
    violations.set('budget', budgetLimit(budget) === 0
      ? `Sıfır bütçe seçtin; bu hobi en az ${formatTL(setup)} başlangıç maliyeti gerektiriyor.`
      : `Başlangıç bütçenin sınırı ${formatTL(budgetLimit(budget))}. Bu hobi için en az ${formatTL(setup)} gerekiyor.`);
  }
  if (choices.get('screenAttitude') === 'no_screen' && screen === true) {
    violations.set('screenAttitude', 'Ekransız bir hobi seçtin; bu uğraş düzenli ekran kullanımı gerektiriyor.');
  }
  if (choices.get('monthly') === 'none' && monthly > 0) {
    violations.set('monthly', `Aylık harcama istemiyorsun. Bu hobi ayda en az ${formatTL(monthly)} gerektiriyor.`);
  }
  const locChoice = choices.get('location');
  const locList = locChoice == null ? [] : Array.isArray(locChoice) ? locChoice : [locChoice];
  if (locList.length === 1 && locList[0] === 'indoor_desk' && ['specialized_venue', 'outdoor'].includes(env.location)) {
    violations.set('location', `Masanda çalışmak istiyorsun. Bu hobinin gerektirdiği yer: ${label(env.location)}.`);
  }
  if (choices.get('noise') === 'silent' && (env.noise_level === 'loud'
    || (env.noise_level === 'moderate' && priorityList.includes('calm')))) {
    violations.set('noise', `Sessiz bir ortam istiyorsun. Bu hobinin ses düzeyi: ${label(env.noise_level)}.`);
  }
  for (const p of priorityList) {
    for (const key of PRIORITIES[p] ?? []) {
      const detail = details.find(item => item.key === key);
      if (detail && detail.fit < 0.5 && !violations.has(key)) {
        violations.set(key, `“${detail.label}” senin kırmızı çizgin. ${detail.caveat}`);
      }
    }
  }
  return violations;
}

function assess(hobby, criteria, preferences) {
  const tags = markers(hobby);
  const context = {
    hobby, tags, motivation: inferMotivation(hobby), screen: screenRequirement(hobby, tags),
    choices: new Map(criteria.map(({ key, choice }) => [key, choice])),
    time: hobby.time_commitment ?? {}, env: hobby.environment ?? {}, ...prices(hobby),
  };
  const details = criteria.map(criterion =>
    describe(criterion, scoreCriterion(criterion.key, criterion.choice, context)));
  const violations = violationsFor(context, details, preferences.priority);
  return { context, details, violations };
}

export function isHardConstraintViolated(hobby, userPreferences = {}) {
  return assess(hobby, activeCriteria(userPreferences), userPreferences).violations.size > 0;
}

function resolveThreshold(mode, options) {
  const configured = MATCH_THRESHOLDS?.[mode];
  const value = options?.threshold ?? configured?.primary ?? configured
    ?? MATCH_THRESHOLDS?.primary ?? MATCH_THRESHOLDS?.strong;
  return Math.min(100, number(value) ?? 75);
}

function scoreHobby(hobby, criteria, preferences, profile, threshold) {
  const { context, details, violations } = assess(hobby, criteria, preferences);
  const activeDetails = details.filter(item => item.known);
  const scoringDetails = activeDetails.length ? activeDetails : details;
  const weightSum = scoringDetails.reduce((sum, item) => sum + item.weight, 0);
  const earned = scoringDetails.reduce((sum, item) => sum + item.contribution, 0);
  const priorWeight = weightSum > 0 ? Math.max(0, (100 - weightSum) * 0.15) : 0;
  const priorFit = 0.60;
  const effectiveWeight = weightSum + priorWeight;
  const arithmetic = weightSum ? (earned + priorWeight * priorFit) / effectiveWeight : 0;
  // Küçük taban, tek bir sıfır uyumun geometrik bileşenin tamamını silmesini önler.
  const logSum = scoringDetails.reduce((sum, item) => sum + item.weight * Math.log(Math.max(0.01, item.fit)), 0)
    + (priorWeight > 0 ? priorWeight * Math.log(priorFit) : 0);
  const geometric = earned > 0 ? Math.exp(logSum / effectiveWeight) : 0;
  const baseScore = 100 * (arithmetic * (1 - profile.blend) + geometric * profile.blend) ** profile.exponent;
  const coreMotivationFit = details.find(item => item.key === 'interest')?.fit ?? null;
  const isCoreMotivationMismatch = coreMotivationFit !== null && coreMotivationFit < 0.45;
  let rawScore = baseScore;
  if (weightSum > 0 && !isCoreMotivationMismatch) {
    const overhead = number(context.time.prep_cleanup_overhead_minutes) ?? 10;
    const easeSignal = (1 - Math.min(1, overhead / 45)) * 0.45
      + (context.time.learning_curve_to_first_win === 'immediate_day1' ? 0.30 : 0.12)
      + (1 - Math.min(1, (context.monthly ?? 0) / 1000)) * 0.25;
    rawScore = clamp((baseScore + (easeSignal - 0.5) * 3.5) / 100) * 100;
  }
  const ceiling = profile.maxScore ?? 96;
  const calibratedScore = rawScore * (ceiling / 100);
  const score = isCoreMotivationMismatch ? Math.min(calibratedScore, 62) : calibratedScore;
  const matchPercentage = Math.min(ceiling, Math.round(score));
  const hardViolations = [...violations.values()];
  const floor = Math.max(40, threshold - 20);
  const priorityList = (Array.isArray(preferences.priority) ? preferences.priority : [preferences.priority])
    .map(token).filter(Boolean);
  let group = 'excluded';
  if (weightSum > 0 && !isCoreMotivationMismatch) {
    if (!violations.size) {
      if (matchPercentage >= threshold) group = 'primary';
      else if (matchPercentage >= floor) group = 'alternative';
    } else if (violations.size === 1 && violations.has('budget')
      && context.choices.get('budget') === 'low' && coreMotivationFit >= 0.65
      && !priorityList.some(p => ['budget', 'budgetLimit', 'cost'].includes(p))
      && context.setup <= SETUP_LIMITS.low * 1.1
      && details.every(item => item.key === 'budget' || item.fit >= 0.9)
      && matchPercentage >= floor) {
      group = 'alternative';
    }
  }
  const criterionDetails = details.map(item => ({
    ...item,
    contributionPercent: earned ? 100 * item.contribution / earned : 0,
  }));
  return {
    ...hobby, score, matchPercentage, group,
    scoreBreakdown: Object.fromEntries(criterionDetails.map(item => [item.key, { ...item }])),
    reasons: criterionDetails.map(item => item.reason).filter(Boolean),
    caveats: [...new Set([...hardViolations, ...criterionDetails.map(item => item.caveat).filter(Boolean)])],
    hardViolations, criterionDetails, coreMotivationFit, isCoreMotivationMismatch,
  };
}

export function evaluateHobbyRecommendations(hobbies = [], userPreferences = {}, mode = 'quick', options = {}) {
  const selectedMode = Object.hasOwn(MODE_PROFILES, mode) ? mode : 'quick';
  const preferences = userPreferences ?? {};
  const criteria = activeCriteria(preferences);
  const threshold = resolveThreshold(selectedMode, options);
  const rank = { primary: 0, alternative: 1, excluded: 2 };
  const allScored = hobbies.map(hobby =>
    scoreHobby(hobby, criteria, preferences, MODE_PROFILES[selectedMode], threshold));
  allScored.sort((a, b) => rank[a.group] - rank[b.group] || b.score - a.score);
  const primaryMatches = allScored.filter(item => item.group === 'primary');
  const alternativeMatches = allScored.filter(item => item.group === 'alternative');
  const firstInterest = Array.isArray(preferences.interest) ? preferences.interest[0] : preferences.interest;
  return {
    primaryMatches, alternativeMatches,
    excludedCount: allScored.length - primaryMatches.length - alternativeMatches.length,
    allScored, activeCriteriaCount: criteria.length,
    meta: {
      mode: selectedMode, threshold, totalEvaluated: allScored.length,
      coreMotivation: INTEREST[token(firstInterest)] ?? null,
    },
  };
}

export function calculateHobbyScores(hobbies = [], userPreferences = {}, mode = 'quick') {
  return evaluateHobbyRecommendations(hobbies, userPreferences, mode).allScored;
}
