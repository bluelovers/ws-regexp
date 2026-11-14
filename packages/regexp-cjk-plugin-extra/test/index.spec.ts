/// <reference types="node" />
import { describe, test, type TestContext } from 'node:test';
import zhRegExp from 'regexp-cjk';
import createZhRegExpPlugin, { IZhRegExpPluginOptions } from '../index';

const allOptions: IZhRegExpPluginOptions = Object.freeze({
	autoDeburr: true,
	autoFullHalf: true,
	autoLocale: true,
	autoVoice: true,
});

describe(`base`, () => {

	([
		{
			title: `autoFullHaif a / Ａ`,
			word: /a/ui,
			word_match: `Ａ`,
			options: {
				autoFullHalf: true,
			}
		},
		{
			title: `autoFullHaif Ａ / a`,
			word: /Ａ/ui,
			word_match: `a`,
			options: {
				autoFullHalf: true,
			}
		},
		{
			title: `autoFullHaif <haif width space> / <full width space>>`,
			word: / /ui,
			word_match: `　`,
			options: {
				autoFullHalf: true,
			}
		},
		{
			title: `autoVoice か / が`,
			word: /か/ui,
			word_match: `が`,
			options: {
				autoVoice: true,
			}
		},
		{
			title: `autoVoice ヘ / ペ`,
			word: /ヘ/ui,
			word_match: `ペ`,
			options: {
				autoVoice: true,
			}
		},
		{
			title: `autoDeburr déjà vu / deja vu`,
			word: /déjà vu/ui,
			word_match: `deja vu`,
			options: {
				autoDeburr: true,
			}
		},
	] as (Parameters<typeof _simpleTest001>)["0"][]).forEach(conf => _simpleTest001(conf));

	function _simpleTest001(conf: {
		title: string,
		word: RegExp | string,
		word_match: string,
		options: IZhRegExpPluginOptions,
	})
	{
		let { title, word_match, word, options } = conf;

		// @ts-ignore
		test(title, function (t: TestContext)
		{
			let re: RegExp;

			if (typeof word === 'string')
			{
				re = new RegExp(word, 'iu');
			}
			else
			{
				re = word;
			}

			const source = re.source;
			const flags = re.flags;

			let actual = new zhRegExp(re, {
				on: [
					createZhRegExpPlugin(options)
				],
			});
			let expected = word_match;

			t.assert.match(expected, actual);
			t.assert.notStrictEqual(expected, source);
			t.assert.notStrictEqual(actual.source, source);

			t.assert.snapshot(actual);
		});
	}

});

describe(`escape`, () =>
{

	[
		{
			title: null,
			input: /\//ui,
			expected: `[\\/／]`,
		},
		{
			title: null,
			input: / /ui,
			expected: `[ 　]`,
		},
		{
			title: null,
			input: /\(/ui,
			expected: `[(（]`,
		},
		{
			title: null,
			input: /\)/ui,
			expected: `[)）]`,
		},
		{
			title: null,
			input: /\[/ui,
			expected: `[\\[［]`,
		},
		{
			title: null,
			input: /\]/ui,
			expected: `[\\]］]`,
		},
		{
			title: null,
			input: /\?/ui,
			expected: `[?？]`,
		},
		{
			title: null,
			input: /\//ui,
			expected: `[\\/／]`,
		},
		{
			title: null,
			input: /\\/ui,
			expected: `[\\\\＼]`,
		},
		{
			title: null,
			input: /\./ui,
			expected: `[.．]`,
		},
		{
			title: null,
			input: /-/ui,
			expected: `[\\-－]`,
		},
		{
			title: null,
			input: /\-/i,
			expected: `[\\-－]`,
		},
		{
			title: null,
			input: /\+/ui,
			expected: `[+＋]`,
		},
		{
			title: null,
			input: /\*/ui,
			expected: `[*＊]`,
		},
		{
			title: null,
			input: / déjà =<>\(\)\[\] \\ \/\?\.-\+\*vu[\-]/ui,
			expected: `[ 　][dｄ][eé][jｊ][aà][ 　][=＝][<＜][>＞][(（][)）][\\[［][\\]］][ 　][\\\\＼][ 　][\\/／][?？][.．][\\-－][+＋][*＊][vｖ][uｕ][\\-]`,
		},

		{
			title: null,
			input: /／/ui,
			expected: `[\\/／]`,
		},
		{
			title: null,
			input: /　/ui,
			expected: `[ 　]`,
		},
		{
			title: null,
			input: /（/ui,
			expected: `[(（]`,
		},
		{
			title: null,
			input: /）/ui,
			expected: `[)）]`,
		},
		{
			title: null,
			input: /［/ui,
			expected: `[\\[［]`,
		},
		{
			title: null,
			input: /］/ui,
			expected: `[\\]］]`,
		},
		{
			title: null,
			input: /？/ui,
			expected: `[?？]`,
		},
		{
			title: null,
			input: /／/ui,
			expected: `[\\/／]`,
		},
		{
			title: null,
			input: /＼/ui,
			expected: `[\\\\＼]`,
		},
		{
			title: null,
			input: /．/ui,
			expected: `[.．]`,
		},
		{
			title: null,
			input: /－/ui,
			expected: `[\\-－]`,
		},
		{
			title: null,
			input: /－/i,
			expected: `[\\-－]`,
		},
		{
			title: null,
			input: /＋/ui,
			expected: `[+＋]`,
		},
		{
			title: null,
			input: /＊/ui,
			expected: `[*＊]`,
		},

		// -----------------

		{
			title: null,
			input: /\//i,
			expected: `[\\/／]`,
		},
		{
			title: null,
			input: / /i,
			expected: `[ 　]`,
		},
		{
			title: null,
			input: /\(/i,
			expected: `[(（]`,
		},
		{
			title: null,
			input: /\)/i,
			expected: `[)）]`,
		},
		{
			title: null,
			input: /\[/i,
			expected: `[\\[［]`,
		},
		{
			title: null,
			input: /\]/i,
			expected: `[\\]］]`,
		},
		{
			title: null,
			input: /\?/i,
			expected: `[?？]`,
		},
		{
			title: null,
			input: /\//i,
			expected: `[\\/／]`,
		},
		{
			title: null,
			input: /\\/i,
			expected: `[\\\\＼]`,
		},
		{
			title: null,
			input: /\./i,
			expected: `[.．]`,
		},
		{
			title: null,
			input: /-/i,
			expected: `[\\-－]`,
		},
		{
			title: null,
			input: /\-/i,
			expected: `[\\-－]`,
		},
		{
			title: null,
			input: /\+/i,
			expected: `[+＋]`,
		},
		{
			title: null,
			input: /\*/i,
			expected: `[*＊]`,
		},

		{
			title: null,
			input: /／/i,
			expected: `[\\/／]`,
		},
		{
			title: null,
			input: /　/i,
			expected: `[ 　]`,
		},
		{
			title: null,
			input: /（/i,
			expected: `[(（]`,
		},
		{
			title: null,
			input: /）/i,
			expected: `[)）]`,
		},
		{
			title: null,
			input: /［/i,
			expected: `[\\[［]`,
		},
		{
			title: null,
			input: /］/i,
			expected: `[\\]］]`,
		},
		{
			title: null,
			input: /？/i,
			expected: `[?？]`,
		},
		{
			title: null,
			input: /／/i,
			expected: `[\\/／]`,
		},
		{
			title: null,
			input: /＼/i,
			expected: `[\\\\＼]`,
		},
		{
			title: null,
			input: /．/i,
			expected: `[.．]`,
		},
		{
			title: null,
			input: /－/i,
			expected: `[\\-－]`,
		},
		{
			title: null,
			input: /＋/i,
			expected: `[+＋]`,
		},
		{
			title: null,
			input: /＊/i,
			expected: `[*＊]`,
		},

	].forEach(conf => {

		let { title, input, expected } = conf;

		test(String(title || input), (t: TestContext) => {

			let source = input.source;

			let actual = new zhRegExp(input, {
				on: [
					createZhRegExpPlugin(allOptions)
				],
			});

			t.assert.notStrictEqual(actual.source, source);
			t.assert.strictEqual(actual.source, expected);

			t.assert.snapshot(actual);

		});

	});

})
