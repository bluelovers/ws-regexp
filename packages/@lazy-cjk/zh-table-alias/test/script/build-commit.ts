/**
 * Created by user on 2020/5/27.
 */

import { crossSpawnGitAsync } from '@git-lazy/spawn';
import { join } from 'path';
import { outputJSON, readJSON } from 'fs-extra';
import { getCachedKeys } from './util';

const __root = join(__dirname, '../..');

(async () =>
{
	const _cache_file = join(__root, 'test', 'cache', 'keys.json');

	let _init: boolean;

	// @ts-ignore
	let old: {
			table_jp: string[],
			table_plus: string[],
		} = await readJSON(_cache_file)
		.then(m => m.default || m)
		.catch(e => {
			// 只有首次建立 cache 時才允許從空表開始；其餘錯誤必須中斷，
			// 否則 _init 會被誤設、整段 diff 被跳過，commit 訊息漏掉所有新 key
			if (e?.code !== 'ENOENT')
			{
				throw e;
			}

			_init = true;

			return {
				table_jp: [] as string[],
				table_plus: [] as string[],
			}
		})
	;

	let new_keys = {
		table_jp: [] as string[],
		table_plus: [] as string[],
	};

	const { table_jp, table_plus } = await import('../../lib/table');

	if (!_init)
	{
		Object.entries(table_jp)
			.forEach(([key, value]) =>
			{

				if (!old.table_jp.includes(key))
				{
					new_keys.table_jp.push(key);
				}
			})
		;

		Object.entries(table_plus)
			.forEach(([key, value]) =>
			{

				if (!old.table_plus.includes(key))
				{
					new_keys.table_plus.push(key);
				}
			})
		;
	}

	let msg = [
		`table_jp:`,
		new_keys.table_jp.join('|'),
		',',
		`table_plus`,
		new_keys.table_plus.join('|'),
	].join(' ');

	console.dir(msg);

	if (1)
	{
		await outputJSON(_cache_file, getCachedKeys({
			table_jp,
			table_plus,
		}), {
			spaces: 2,
		})
	}

	await crossSpawnGitAsync('git', [
		`add`,
		`./lib`,
		`./test`,
	], {
		cwd: __root,
		stdio: 'inherit',
	});

	if (1)
	{
		await crossSpawnGitAsync('git', [
			`commit`,
			`-m`,
			`build(zh-table-alias): zh-table-alias ${msg}`,
			`--`,
			`./lib`,
			`./test`,
		], {
			cwd: __root,
			stdio: 'inherit',
			throwError: false,
		});
	}

})();
