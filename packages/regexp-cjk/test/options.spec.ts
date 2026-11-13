/// <reference types="node" />
import { test, type TestContext } from 'node:test';
import zhRegExp from '../index';
import { SymDefaults } from '../lib/core';

test(`defaultFlags`, (t: TestContext) =>
{

	const flags = 'u';

	let ro = zhRegExp.use({
		flags,
	});

	let actual = new ro(/k/).flags;
	let expected = flags;

	t.assert.strictEqual(actual, expected);
	t.assert.snapshot(actual);

	t.assert.snapshot(new ro(/k/));

});

test(`當 flags != '' 時 使用 flags`, (t: TestContext) =>
{

	const flags = 'u';

	let ro = zhRegExp.use({
		flags,
	});

	let actual = new ro(/k/, 'g').flags;
	let expected = 'g';

	t.assert.strictEqual(actual, expected);
	t.assert.snapshot(actual);

	t.assert.snapshot(new ro(/k/, 'g'));

});

test(`當 flags = '' 時 使用 defaultFlags`, (t: TestContext) =>
{

	const flags = 'u';

	let ro = zhRegExp.use({
		flags,
	});

	let r = new ro(/k/, '');

	let actual = r.flags;
	let expected = flags;

	t.assert.strictEqual(actual, expected);
	t.assert.snapshot(actual);

	t.assert.snapshot(r);
	t.assert.ok(r instanceof zhRegExp);

});

test(`當使用於 zhRegExp.use 內時 自動將 flags 轉換為 defaultFlags`, (t: TestContext) =>
{

	const flags = 'u';

	let ro = zhRegExp.use({
		flags,
	});

	let actual = ro[SymDefaults];
	let expected = flags;

	t.assert.strictEqual(actual.defaultFlags, expected);
	t.assert.strictEqual(actual.flags, undefined);
	t.assert.snapshot(actual);

});
