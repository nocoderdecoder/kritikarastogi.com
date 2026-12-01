import assert from 'node:assert/strict';
import test from 'node:test';
import { hasStaccatoParagraph } from './prose-rhythm.mjs';

test('Markdown citation destinations stay out of sentence counting', () => {
  const paragraph = 'The procurement team asks for evidence about how the controls behave across deployments [Source](https://news.example.com/research/v2.5?topic=controls).';
  assert.equal(hasStaccatoParagraph(paragraph), false);
});

test('numbered diagnostics and headings stay separate from prose', () => {
  const diagnostic = '## How can buyers verify control?\n1. What can the agent access?\n2. Who signs off?\n3. What is recorded?';
  assert.equal(hasStaccatoParagraph(diagnostic), false);
});

test('abbreviations, decimals, and wrapped lines stay inside sentences', () => {
  const paragraph = 'The U.S. procurement program now asks for 2.5 years of\nevidence from each vendor. This adds a review step.';
  assert.equal(hasStaccatoParagraph(paragraph), false);
});

test('three consecutive short sentences in a paragraph are rejected', () => {
  assert.equal(hasStaccatoParagraph('Stop. Check again. Then ship.'), true);
  assert.equal(hasStaccatoParagraph('1. Stop. Check again. Then ship.'), true);
  assert.equal(hasStaccatoParagraph('Stop. Check [the source](https://news.example.com/v2.5). Then ship.'), true);
});

test('sentence runs reset after a long sentence or paragraph break', () => {
  assert.equal(hasStaccatoParagraph('Stop. Check again.\n\nThen ship.'), false);
  assert.equal(hasStaccatoParagraph('Stop. Check again. Review the complete record with the team before making a decision. Then ship.'), false);
});
