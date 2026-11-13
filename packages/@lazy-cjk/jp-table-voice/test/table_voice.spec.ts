/// <reference types="node" />
import { describe, it, test, type TestContext } from 'node:test';
import { table_voice, ITableVoiceKeys, getVoiceAll, EnumTableVoice, toVoice01, toVoice02, toVoice03 } from '..';
import { array_unique } from 'array-hyper-unique';

describe(`table_voice_keys`, () =>
{
	let table_voice_keys = Object.keys(table_voice) as ITableVoiceKeys[];

	table_voice_keys
		.forEach((char) => {

			const arr = getVoiceAll(char);
			const len = arr.length;

			// @ts-ignore
			it(`${char}.length 1 ~ 3`, function (t: TestContext)
			{
				t.assert.ok(Array.isArray(arr));
				t.assert.ok(arr.length > 1);
				t.assert.ok(arr.length <= 3);

				let actual = arr[EnumTableVoice['01']];
				let expected = toVoice01(char);

				t.assert.strictEqual(actual, expected);

				t.assert.strictEqual(array_unique(arr).length, len);

				t.assert.snapshot(actual);
				t.assert.snapshot(arr);
			});

			it(`${char} 01`, function (t: TestContext)
			{
				t.assert.strictEqual(toVoice01(char), getVoiceAll(char)[EnumTableVoice['01']]);
				t.assert.strictEqual(EnumTableVoice['01'], 0);
			});

			it(`${char} 02`, function (t: TestContext)
			{
				t.assert.strictEqual(toVoice02(char), getVoiceAll(char)[EnumTableVoice['02']]);
				t.assert.strictEqual(EnumTableVoice['02'], 1);
			});

			it(`${char} 03`, function (t: TestContext)
			{
				t.assert.strictEqual(toVoice03(char), getVoiceAll(char)[EnumTableVoice['03']]);
				t.assert.strictEqual(EnumTableVoice['03'], 2);
			});

		})
	;

})

describe(`getVoice`, () =>
{

	test(`か`, (t: TestContext) =>
	{
		let char = 'か';

		let actual = getVoiceAll(char);

		t.assert.strictEqual(toVoice01(char), char);
		t.assert.strictEqual(toVoice02(char), 'が');
		t.assert.strictEqual(toVoice03(char), undefined);
		t.assert.snapshot(actual);

	});

})

describe(`throw error`, () =>
{

	test(`null`, (t: TestContext) =>
	{
		t.assert.throws(() => toVoice01(null));
	});

	test(`undefined`, (t: TestContext) =>
	{
		t.assert.throws(() => toVoice01(void 0));
	});

	test(`empty text`, (t: TestContext) =>
	{
		t.assert.throws(() => toVoice01(''));
	});

	test(`k`, (t: TestContext) =>
	{
		t.assert.doesNotThrow(() => toVoice01('k'));
	});

})
