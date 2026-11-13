/// <reference types="node" />
import { AssertSnapshotOptions, test, type TestContext } from 'node:test';
import { parsePattern, parseFlags, parseRegExp } from '../index';

import { inspect } from 'node:util';

import { snapshot } from 'node:test';

function safeStringify(obj) {
  const seen = new WeakSet();
  return JSON.stringify(obj, (key, value) => {
    if (typeof value === 'object' && value !== null) {
      if (seen.has(value)) {
        return '[Circular]'; // 遇到循環引用時以字串代替，或回傳 undefined 略過
      }
      seen.add(value);
    }
    return value;
  }, 2);
}

snapshot.setDefaultSnapshotSerializers([safeStringify]);

// snapshot.setDefaultSnapshotSerializers([
//   (val) => inspect(val, {
//     depth: Infinity,
//     compact: false,
//     sorted: true,
//   })
// ]);

test(`parsePattern`, (t: TestContext) =>
{

	let actual = parsePattern(/麻#_@_#痹/.source);
	let expected = `麻#_@_#痹`;

	t.assert.strictEqual(actual.raw, expected);
	t.assert.snapshot(actual);

});

test(`parseFlags`, (t: TestContext) =>
{

	let actual = parseFlags('ygmisu');

	t.assert.snapshot(actual);

});

test(`parseRegExp`, (t: TestContext) =>
{

	let actual = parseRegExp(/麻#_@_#痹/u.toString());

	t.assert.snapshot(actual);

});
