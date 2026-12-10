import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readNote } from '../src/endpoint.js';

test('returns 404 for a missing note', () => {
  assert.equal(readNote({ id: 'missing' }, []).status, 404);
});
