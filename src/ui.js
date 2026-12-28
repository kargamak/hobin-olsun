import { getIcon } from './icons.js';

export const number = value => Number(value).toLocaleString('tr-TR', { maximumFractionDigits: 2 });
export const list = value => Array.isArray(value) ? value : value == null || value === '' ? [] : [value];
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
export const e = escapeHtml;
const distinct = values => [...new Set(values.flat().filter(v => v != null && v !== ''))];
export const bullets = (values, tag = 'ul') => `<${tag}>${list(values).map(v => `<li>${e(v)}</li>`).join('')}</${tag}>`;
export const icon = (name, size = 18) => getIcon(name, '', size) || '';
export const safeUrl = (value, local = false) => {
  if (!value) return '';
  try {
    const url = new URL(value, local ? document.baseURI : undefined);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
};

export const warnings = h => distinct([...list(h.hardViolations), ...list(h.caveats),
  ...(h.isCoreMotivationMismatch ? ['Ana motivasyonunla uyumu sınırlı.'] : [])]);
