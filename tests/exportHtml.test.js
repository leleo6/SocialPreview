import test from 'node:test';
import assert from 'node:assert/strict';
import { generateProfileHtml } from '../src/export/exportHtml.js';

test('generateProfileHtml returns self-contained read-only HTML', () => {
  const sample = {
    user: 'studio.luz',
    name: 'Studio Luz',
    cat: 'Fotografía',
    bio: 'Luz natural\nMadrid',
    link: 'luz.example',
    music: '♫ Track',
    followers: '1 200',
    following: '150',
    avatar: 'data:image/jpeg;base64,AAA',
    mode: 'mobile',
    dark: true,
    grid: '34',
    followed: false,
    posts: [
      {
        id: 'p1',
        imgs: ['data:image/jpeg;base64,BBB'],
        caption: 'Atardecer',
        likes: 12,
        liked: false,
        comments: ['Genial'],
      },
    ],
    hl: [
      {
        id: 'h1',
        title: 'Viajes',
        cover: 'data:image/jpeg;base64,CCC',
        items: ['data:image/jpeg;base64,DDD'],
      },
    ],
  };

  const html = generateProfileHtml(sample);
  assert.ok(html.startsWith('<!doctype html>'));
  assert.ok(html.includes('Studio Luz (@studio.luz)'));
  assert.ok(html.includes('class="dk"'));
  assert.ok(html.includes('data:image/jpeg;base64,AAA'));
  assert.ok(html.includes('data:image/jpeg;base64,BBB'));
  assert.ok(!html.includes('contenteditable'));
  assert.ok(!html.includes('https://cdn.jsdelivr.net'));
});
