import test from 'node:test';
import assert from 'node:assert/strict';
import { circularIndex, esc, plus1, sanitizeFilename, uid } from '../src/utils/format.js';

test('uid generates non-empty unique strings', () => {
  const a = uid();
  const b = uid();
  assert.equal(typeof a, 'string');
  assert.ok(a.length >= 5);
  assert.notEqual(a, b);
});

test('plus1 increments formatted follower counts', () => {
  assert.equal(plus1('3 970'), '3 971');
  assert.equal(plus1('999'), '1 000');
  assert.equal(plus1('1.234'), '1 235');
  assert.equal(plus1('12K'), '12K');
});

test('circularIndex wraps smoothly forward and backward', () => {
  assert.equal(circularIndex(0, 1, 3), 1);
  assert.equal(circularIndex(2, 1, 3), 0);
  assert.equal(circularIndex(0, -1, 3), 2);
  assert.equal(circularIndex(1, -1, 3), 0);
  assert.equal(circularIndex(0, 1, 1), 0);
});

test('esc escapes HTML entities and sanitizeFilename produces safe slugs', () => {
  assert.equal(esc('<script>"&"'), '&lt;script&gt;&quot;&amp;&quot;');
  assert.equal(sanitizeFilename('Alex Rivera / Studio!'), 'alex-rivera-studio');
  assert.equal(sanitizeFilename(''), 'usuario');
});
