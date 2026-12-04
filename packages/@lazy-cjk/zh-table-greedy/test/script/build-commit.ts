/**
 * Created by user on 2020/5/27.
 */

import { crossSpawnGitAsync } from '@git-lazy/spawn';
import { join } from 'path';
import { outputJSON, readJSON } from 'fs-extra';
import { tryBuild } from './util';

const __root = join(__dirname, '../..');

(async () =>
{
	const _cache_file = join(__root, 'test', 'cache', 'keys.json');

	await tryBuild();
	//await tryBuild(true);

	// @ts-ignore
	let old: string[] = await readJSON(_cache_file)
		.catch(e =>
		{
			// 只有首次建立 cache 時才允許從空表開始；其餘錯誤（編碼、結構異常）必須中斷，
			// 否則會把全部 key 誤判為新增，產出錯誤的 commit 訊息
			if (e?.code === 'ENOENT')
			{
				return [] as string[];
			}

			throw e;
		})
	;

	let new_keys = [] as string[];
	let exists_keys = [] as string[];

	const { _greedyTableCacheMap } = await import('../../lib/table');

	_greedyTableCacheMap
		.forEach((value, key) =>
		{

			if (!old.includes(key))
			{
				new_keys.push(key);
			}

			exists_keys.push(key);

		})
	;

	let msg = new_keys.join('|');

	console.dir(msg);

	if (1)
	{
		await outputJSON(_cache_file, exists_keys, {
			spaces: 2,
		})
	}

	await crossSpawnGitAsync('git', [
		`add`,
		`./lib/table.ts`,
		`./lib/table.js`,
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
			`feat(zh-table-greedy): zh-table-greedy ${msg}`,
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
