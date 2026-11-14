/// <reference types="node" />
import { describe, test, type TestContext } from 'node:test';
import slugify from '../index';

import emoji from 'emoji.json';

describe(`emoji`, () =>
{

	emoji
		.forEach(({ char, name }) =>
		{

			test(`${char} ${name}`, (t: TestContext) =>
			{

				let actual = slugify(char, {
					emoji: true,
				});

				t.assert.notStrictEqual(actual, char);
				t.assert.snapshot(actual);

			});

		})
	;

})
