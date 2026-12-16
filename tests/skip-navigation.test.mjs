import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const page = await readFile(new URL('../src/routes/+page.svelte', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/app.css', import.meta.url), 'utf8');

test('provides keyboard skip navigation to the calculator main landmark', () => {
  assert.match(page, /class="skip-link" href="#main">Skip to calculator/);
  assert.match(page, /<main class="shell" id="main" tabindex="-1">/);
  assert.doesNotMatch(page, /<section class="intro" id="main">/);
  assert.match(styles, /\.skip-link:focus/);
});

test('keeps keyboard focus and reduced motion visible in both themes', () => {
  assert.match(styles, /:focus-visible/);
  assert.match(styles, /\[data-theme="dark"\] :focus-visible/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
});
