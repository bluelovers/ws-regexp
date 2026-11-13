/// <reference types="node" />
import { test, type TestContext, describe, it } from 'node:test';
import zhRegExp, { ParserEventEmitterEvent } from '../index';
import ParserEventEmitter from 'regexp-parser-event';

import { snapshot } from 'node:test';

function safeStringify(obj) {
	const seen = new WeakSet();
	return JSON.stringify(obj, (key, value) => {
		if (typeof value === 'object' && value !== null) {
			if (seen.has(value)) {
				return '[Circular]'; // 遇到循環引用時以字串代替，或回傳 undefined 略過
			}
			seen.add(value);
		}
		return value;
	}, 2);
}

snapshot.setDefaultSnapshotSerializers([safeStringify]);

describe(`^(?:戰記)$`, () =>
{
	const source = `^(?:戰記)$`;
	const expected = /^\^\(\?:\[[^\[\]]{2,}\]\[[^\[\]]{2,}\]\)\$$/;

	test(`base`, (t: TestContext) =>
	{

		let actual = new zhRegExp(source, '', {
			greedyTable: true,
		});

		t.assert.match(actual.source, expected);
		t.assert.notStrictEqual(actual.source, source);
		t.assert.snapshot(actual);

	});

	test(`event.on`, (t: TestContext) =>
	{

		let bool: boolean;

		let actual = new zhRegExp(source, '', {
			greedyTable: true,
			on: {
				[ParserEventEmitterEvent.change](ast, event)
				{
					t.assert.snapshot({
						event,
						ast,
					});

					bool = true;
				},
			},
		});

		t.assert.match(actual.source, expected);
		t.assert.notStrictEqual(actual.source, source);

		t.assert.ok(bool);
		t.assert.snapshot(actual);

	});

})

describe(`check Punctuation`, () =>
{

	const actual = new zhRegExp(/([\p{Punctuation}])/u);
	const expected = /([\p{Punctuation}])/u;

	test(`base`, (t: TestContext) =>
	{
		t.assert.strictEqual(actual.source, expected.source);
		t.assert.snapshot(actual);
	});

	test(`，`, (t: TestContext) =>
	{
		let str = `，`;

		t.assert.strictEqual(actual.test(`，`), expected.test(str));
		t.assert.snapshot(actual.test(`，`));
	});

})

describe(`simple test regex is not break`, () =>
{

	[
		`麻#_@_#痹`,
		`国國`,
	].forEach(v => _simpleTest002(v));

	[
		'(^|[^\\w\'’])(\\d+(?:,\\d+)*)(?![\\w\'’])',
		/国|國/.source,
	].forEach(v => _simpleTest001(v));

	function _simpleTest001(expected: string, cb?: (t: TestContext, data: {
		expected: string,
		actual,
		r1,
		r2,
		ev,
	}) => any)
	{
		it(expected, async function (t: TestContext)
		{
			let ev = ParserEventEmitter.create(expected, 'u');
			ev.resume();

			let actual = ev.getSource(true);

			t.assert.strictEqual(actual, expected);

			let r1 = new zhRegExp(expected, 'u');
			let r2 = new zhRegExp(actual, 'u');

			t.assert.strictEqual(r1.source, r2.source);

			t.assert.snapshot(actual);
			t.assert.snapshot(ev);

			if (cb)
			{
				await cb(t, {
					expected,
					actual,
					r1,
					r2,
					ev,
				})
			}

		});

	}

	function _simpleTest002(expected: string)
	{
		_simpleTest001(expected, (t, {
			expected,
			actual,
			r1,
			r2,
		}) => {
			t.assert.match(expected, r1);
			t.assert.match(expected, r2);
			t.assert.notStrictEqual(r1.source, expected);
			t.assert.notStrictEqual(r2.source, expected);

			t.assert.snapshot(actual);
		});
	}

});

test(`not change`, (t: TestContext) =>
{

	let bool: boolean;

	let actual = new zhRegExp(`111`, '', {
		greedyTable: true,
		on: {
			[ParserEventEmitterEvent.change](ast, event)
			{
				bool = true;
			}
		}
	});

	t.assert.ok(!bool);
	t.assert.snapshot(actual);
});
