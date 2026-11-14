/// <reference types="node" />
import { test, type TestContext } from 'node:test';
import XRegExp from 'xregexp';
import addSupportToXRegExp, { isInstalled } from '../index';

test(`demo`, (t: TestContext) =>
{

	let actual = addSupportToXRegExp();
	let expected = XRegExp;

	console.dir(actual);

	t.assert.strictEqual(actual, expected);
	t.assert.ok(isInstalled(XRegExp));

	let source = '(の|像)';

	let actual2 = XRegExp(source)

	console.dir(actual2);

	t.assert.notStrictEqual(actual2.source, source);
	t.assert.match(actual2.source, /^\(\[.+\]\)$/);

	t.assert.match('象', actual2);
	t.assert.match('的', actual2);

});
