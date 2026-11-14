/// <reference types="node" />
import { test, type TestContext } from 'node:test';
import { ParserEventEmitterEventList, ParserEventEmitterEvent, ParserEventEmitter } from '../index';

test(`ParserEventEmitterEventList`, (t: TestContext) =>
{

	let actual = ParserEventEmitterEventList;
	// @ts-ignore
	let expected = Object.keys(ParserEventEmitterEvent);

	t.assert.deepStrictEqual(actual, expected);
	t.assert.snapshot(actual);

});

test('(^|[^\\w\'’])(\\d+(?:,\\d+)*)(?![\\w\'’])', (t: TestContext) =>
{

	const str: string = '(^|[^\\w\'’])(\\d+(?:,\\d+)*)(?![\\w\'’])';

	let ev = ParserEventEmitter.create(str, 'u');
	ev.resume();

	let actual = ev.getSource(true);
	let expected = str;

	t.assert.strictEqual(actual, expected);
	t.assert.snapshot(actual);

});

test(`麻#_@_#痹`, (t: TestContext) =>
{

	const str: string = `麻#_@_#痹`;

	let ev = ParserEventEmitter.create(str, 'u');
	ev.resume();

	let actual = ev.getSource(true);
	let expected = str;

	t.assert.strictEqual(actual, expected);
	t.assert.snapshot(actual);

});
