/// <reference types="node" />
import { test, type TestContext } from 'node:test';
import _zhRegExp from 'regexp-cjk';
import createZhRegExpCorePlugin from '../index';

let zhRegExp: typeof _zhRegExp = _zhRegExp.use({
	flags: 'u',
	onCore: [
		createZhRegExpCorePlugin({
			/**
			 * just do it
			 */
			//escapeAll: true,
			/**
			 * auto detect do or not
			 * @default true
			 */
			escapeAuto: true,
		}),
	],
});

test(`[中文\\p{Punctuation}]`, (t: TestContext) =>
{

	let actual = new zhRegExp(`[中文\\p{Punctuation}]`);

	t.assert.match('中', actual);
	t.assert.match('文', actual);
	t.assert.match(',', actual);
	t.assert.match('，', actual);
	t.assert.doesNotMatch('p', actual);
	t.assert.doesNotMatch('P', actual);

	t.assert.snapshot(actual);

});
