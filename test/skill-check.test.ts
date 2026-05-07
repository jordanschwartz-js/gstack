import { describe, expect, test } from 'bun:test';
import * as path from 'path';

const ROOT = path.resolve(import.meta.dir, '..');

describe('skill:check', () => {
  test('does not require primary-host outputs for templates skipped by the primary host', () => {
    const result = Bun.spawnSync(['bun', 'run', 'scripts/skill-check.ts'], {
      cwd: ROOT,
      stdout: 'pipe',
      stderr: 'pipe',
    });

    const output = `${result.stdout.toString()}\n${result.stderr.toString()}`;
    expect(output).not.toMatch(/\n\s+claude\/SKILL\.md\s+.*generated file missing/);
  });
});
