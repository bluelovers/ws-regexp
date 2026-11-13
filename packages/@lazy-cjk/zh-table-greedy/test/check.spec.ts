// @ts-ignore
import { _greedyTableCacheRegexp } from '../lib/table/re.ts';
import { reToStringList } from '../lib/util';
import { _re_cjk_conv_for_regexp_cjk } from 'regexp-helper/lib/cjk-conv';
import { _greedyTableCacheTest } from '../lib/table.js';

const reTest = _re_cjk_conv_for_regexp_cjk('u');

describe(`validate char of map`, () =>
{
	const _greedyTableCacheMap = new Map<string, string[]>();

	_greedyTableCacheRegexp
		.forEach(([re, char]) => {

			const a = reToStringList(re, char)

			test(a.join('|'), () =>
			{

				expect(a).not.toContain('|');

				a.forEach(c =>
				{
					const bool = _greedyTableCacheMap.has(c);

					if (bool)
					{
						console.log(c, _greedyTableCacheMap.get(c))
					}

					expect(bool)
						.toBeFalsy()
					;

					expect(c)
						.toMatch(reTest)
					;

					expect(c)
						.toMatch(_greedyTableCacheTest)
					;

					_greedyTableCacheMap.set(c, a)
				});

				expect(a).toMatchSnapshot();

			});

		})
	;

})
