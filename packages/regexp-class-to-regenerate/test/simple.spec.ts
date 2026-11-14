/// <reference types="node" />
import { test, type TestContext } from 'node:test';
import regexpClassToObject from '../index';

test(`regexpClassToObject`, (t: TestContext) =>
{

	let actual = regexpClassToObject(/[\u200b-\u200f\ufeff\u2060]/ug)
		.remove(0x200d);

	let re = actual.toRegExp();

	t.assert.ok(re instanceof RegExp);

	t.assert.snapshot(actual);
	t.assert.snapshot(re);

});
