import { describe, expect, it } from 'vitest';
import { defaultLocale, locales } from '@shared/config';
import path from 'node:path';
import fs from 'node:fs';

const flattenTranslations = (value: Record<string, unknown>, prefix = ''): string[] => {
  const keys: string[] = [];

  Object.entries(value).forEach(([key, childValue]) => {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;

    if (typeof childValue === 'string') {
      keys.push(nextPrefix);
      return;
    }

    if (childValue && typeof childValue === 'object' && !Array.isArray(childValue)) {
      keys.push(...flattenTranslations(childValue as Record<string, unknown>, nextPrefix));
    }
  });

  return keys;
};

const collectSourceFiles = (dir: string, ignoredDir: string): string[] => {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];

  entries.forEach((entry) => {
    const entryPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (entryPath.startsWith(ignoredDir)) {
        return;
      }
      files.push(...collectSourceFiles(entryPath, ignoredDir));
      return;
    }

    if (entry.isFile() && (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx'))) {
      files.push(entryPath);
    }
  });

  return files;
};

describe('i18n keys consistency', () => {
  const baseTranslations = locales[defaultLocale];
  const baseKeys = flattenTranslations(baseTranslations);
  const baseKeySet = new Set(baseKeys);

  it('keeps locale keys in sync with the default locale', () => {
    Object.entries(locales).forEach(([locale, translations]) => {
      const keys = flattenTranslations(translations);
      const keySet = new Set(keys);

      const missingKeys = baseKeys.filter((key) => !keySet.has(key));
      const extraKeys = keys.filter((key) => !baseKeySet.has(key));

      expect(missingKeys, `[${locale}] missing keys: ${missingKeys.join(', ')}`).toEqual([]);
      expect(extraKeys, `[${locale}] extra keys: ${extraKeys.join(', ')}`).toEqual([]);
    });
  });

  it('keeps translation keys used in code valid and non-empty', () => {
    const srcDir = path.resolve(__dirname, '../../..');
    const localesDir = path.resolve(__dirname, 'locales');
    const files = collectSourceFiles(srcDir, localesDir);

    const usedKeys = new Set<string>();
    const invalidKeys = new Set<string>();
    const tCallRegex = /\bt\(\s*['"]([^'"]+)['"]\s*\)/g;
    const stringLiteralRegex = /['"]([^'"]+)['"]/g;

    files.forEach((filePath) => {
      const content = fs.readFileSync(filePath, 'utf8');

      for (const match of content.matchAll(tCallRegex)) {
        const key = match[1];
        if (!baseKeySet.has(key)) {
          invalidKeys.add(key);
        } else {
          usedKeys.add(key);
        }
      }

      for (const match of content.matchAll(stringLiteralRegex)) {
        const candidate = match[1];
        if (baseKeySet.has(candidate)) {
          usedKeys.add(candidate);
        }
      }
    });

    const unusedKeys = baseKeys.filter((key) => !usedKeys.has(key));

    const invalidKeysList = Array.from(invalidKeys);
    expect(invalidKeysList, `Unknown translation keys: ${invalidKeysList.join(', ')}`).toEqual([]);
    expect(unusedKeys, `Unused translation keys: ${unusedKeys.join(', ')}`).toEqual([]);
  });
});
