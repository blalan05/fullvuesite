import assert from 'node:assert/strict';
import { test } from 'node:test';
import { modulesInQuery } from './picks.ts';
import { readTrial } from './trial.ts';

const good = {
	companyName: 'Prairie Creek Outfitters',
	firstName: 'Tom',
	lastName: 'Hartwell',
	contactEmail: 'tom@prairiecreek.example',
	phone: '',
	companySize: '',
	modules: ['core', 'sales', 'sales', 'Not a key!'],
	termsAccepted: true
};

const fieldFor = (change: object) => {
	const read = readTrial({ ...good, ...change });
	return read.ok ? null : read.field;
};

test('a complete request passes, with the module list cleaned', () => {
	const read = readTrial(good);
	assert.ok(read.ok);
	assert.deepEqual(read.trial.modules, ['core', 'sales']);
});

test('the first field that is wrong is named', () => {
	assert.equal(fieldFor({ companyName: ' ' }), 'companyName');
	assert.equal(fieldFor({ companyName: 'x'.repeat(121) }), 'companyName');
	assert.equal(fieldFor({ firstName: 'x'.repeat(61) }), 'firstName');
	assert.equal(fieldFor({ lastName: undefined }), 'lastName');
	assert.equal(fieldFor({ phone: '123' }), 'phone');
	assert.equal(fieldFor({ companySize: '7' }), 'companySize');
	assert.equal(fieldFor({ termsAccepted: 'yes' }), 'termsAccepted');
});

test('email addresses the Console would refuse are caught here', () => {
	for (const contactEmail of ['tom', 'tom@shop', 'tom@@shop.com', 'a..b@shop.com', 'tom@shop.c'])
		assert.equal(fieldFor({ contactEmail }), 'contactEmail', contactEmail);
	for (const contactEmail of ['tom+x@shop.co.uk', "o'neil@shop.com"])
		assert.equal(fieldFor({ contactEmail }), null, contactEmail);
});

test('nonsense is refused, not thrown', () => {
	for (const raw of [null, undefined, 'text', 4, []]) assert.equal(readTrial(raw).ok, false);
});

test('line breaks cannot reach the Console', () => {
	const read = readTrial({ ...good, companyName: 'One\nTwo' });
	assert.ok(read.ok);
	assert.equal(read.trial.companyName, 'One Two');
});

test('modules in an address are read, and unknown ones dropped', () => {
	assert.deepEqual(modulesInQuery('?modules=field,sales,field,nope'), ['field', 'sales']);
	assert.deepEqual(modulesInQuery('?with=sds', 'with'), ['sds']);
	assert.deepEqual(modulesInQuery(''), []);
});
