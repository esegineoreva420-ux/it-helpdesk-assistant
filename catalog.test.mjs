
import assert from 'node:assert/strict';
import test from 'node:test';
import { searchBooks } from './catalog.mjs';

test('finds relevant IT troubleshooting issues', () => {
  const result = searchBooks({ query: 'internet connection' });

  assert.ok(Array.isArray(result.issues));
  assert.ok(result.issues.length > 0);
  assert.ok(
    result.issues.some((issue) =>
      issue.title.toLowerCase().includes('internet')
    )
  );
});

test('finds DNS troubleshooting guidance', () => {
  const result = searchBooks({ query: 'DNS resolution' });

  assert.ok(result.issues.length > 0);
  assert.ok(
    result.issues.some((issue) =>
      issue.title.toLowerCase().includes('dns')
    )
  );
});

test('asks for a problem description when the query is empty', () => {
  const result = searchBooks({ query: '' });

  assert.equal(
    result.error,
    'Please describe the IT problem you need help with.'
  );
});
