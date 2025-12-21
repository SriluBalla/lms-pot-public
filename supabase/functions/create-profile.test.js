import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it } from 'vitest';

describe('create-profile function presence', () => {
  it('file exists and is a server function (contains serve())', () => {
    const path = resolve(__dirname, 'create-profile', 'index.ts');
    const content = readFileSync(path, 'utf8');
    // We don't execute the Deno function in Node tests; assert the file contains a server entrypoint
    expect(content.includes('serve(')).toBe(true);
  });
});
