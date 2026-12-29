import assert from 'node:assert/strict';
import { test } from 'node:test';
import { modulesInQuery, neededBy, settlePicks } from './picks.ts';

test('an address brings the modules it names, and the ones those need', () => {
	assert.deepEqual(modulesInQuery('?modules=field,sales'), ['field', 'sales']);
	assert.deepEqual(modulesInQuery('?modules=rentals'), ['rentals', 'assets']);
	assert.deepEqual(modulesInQuery('?with=hiring', 'with'), ['hiring', 'hr']);
	assert.deepEqual(modulesInQuery('?modules=nonsense,,sales'), ['sales']);
	assert.deepEqual(modulesInQuery(''), []);
});

test('checking a module adds the one it needs, and unchecking that one takes both', () => {
	assert.deepEqual(settlePicks(['core'], ['core', 'rentals']), ['core', 'rentals', 'assets']);
	assert.deepEqual(settlePicks(['core', 'assets', 'rentals'], ['core', 'rentals']), ['core']);
	assert.deepEqual(settlePicks(['core', 'assets', 'rentals'], ['core', 'assets']), ['core', 'assets']);
	assert.deepEqual(settlePicks(['core'], ['core', 'field']), ['core', 'field']);
});

test('a needed module that is not offered neither appears nor takes the other away', () => {
	const offered = (key: string) => key !== 'assets';
	assert.deepEqual(settlePicks(['core'], ['core', 'rentals'], offered), ['core', 'rentals']);
	assert.deepEqual(settlePicks(['assets', 'rentals'], ['rentals'], offered), ['rentals']);
});

test('the form can say why a module is in the set', () => {
	assert.equal(neededBy('assets', ['core', 'rentals', 'assets']), 'Rentals');
	assert.equal(neededBy('assets', ['core', 'assets']), '');
});
