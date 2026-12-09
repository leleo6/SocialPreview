/**
 * Generates a short random identifier.
 * @returns {string}
 */
export function uid() {
  return Math.random().toString(36).slice(2, 9);
}

/**
 * Escapes HTML special characters for safe interpolation.
 * @param {string} str
 * @returns {string}
 */
export function esc(str) {
  return String(str).replace(/[&<>"]/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
  })[c]);
}

/**
 * Sanitizes a username into a safe filename slug.
 * @param {string} name
 * @returns {string}
 */
export function sanitizeFilename(name) {
  return String(name || 'usuario')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'usuario';
}

/**
 * Increments a formatted follower count string (e.g. "3 970" -> "3 971") if numeric.
 * @param {string} val
 * @returns {string}
 */
export function plus1(val) {
  const trimmed = String(val).trim();
  if (!/^\d{1,3}([ .]?\d{3})*$/.test(trimmed)) {
    return val;
  }
  const next = Number(trimmed.replace(/\D/g, '')) + 1;
  return String(next).replace(/\B(?=(\d{3})+$)/g, ' ');
}

/**
 * Computes the next circular index in a list of given length.
 * @param {number} current
 * @param {number} delta
 * @param {number} length
 * @returns {number}
 */
export function circularIndex(current, delta, length) {
  if (length <= 0) return 0;
  return (((current + delta) % length) + length) % length;
}
