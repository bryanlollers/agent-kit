import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subtract } from '../src/math.js';

test('subtracts two numbers', () => {
  assert.equal(subtract(5, 2), 3);
});
