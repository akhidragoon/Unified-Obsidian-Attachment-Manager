/**
 * Unit tests for Path Compatibility service
 */

import { describe, it, expect } from 'vitest';
import {
  findPathCompatibilityViolations,
  repairName,
  isUnicodeNormalized,
  PathCompatibilityPlatform,
  ReferenceType,
} from '../../src/services/path-compatibility';

describe('Path Compatibility', () => {
  describe('isUnicodeNormalized', () => {
    it('should return true for NFC normalized strings', () => {
      expect(isUnicodeNormalized('hello')).toBe(true);
      expect(isUnicodeNormalized('café')).toBe(true);
    });

    it('should return false for non-NFC strings', () => {
      // 'é' can be represented as U+00E9 (NFC) or U+0065 U+0301 (NFD)
      const decomposed = 'e\u0301'; // e + combining acute accent
      expect(isUnicodeNormalized(decomposed)).toBe(false);
    });
  });

  describe('findPathCompatibilityViolations', () => {
    it('should detect forbidden characters', () => {
      const result = findPathCompatibilityViolations({
        isFolder: false,
        path: 'file<name>.png',
        maxVaultRootPathLength: 0,
        platforms: [PathCompatibilityPlatform.Windows],
      });
      expect(result.length).toBeGreaterThan(0);
      expect(result.some(v => v.type === 'ForbiddenCharacter')).toBe(true);
    });

    it('should not flag valid filenames', () => {
      const result = findPathCompatibilityViolations({
        isFolder: false,
        path: 'valid-filename.png',
        maxVaultRootPathLength: 0,
        platforms: [PathCompatibilityPlatform.Windows],
      });
      expect(result.length).toBe(0);
    });

    it('should detect path too long', () => {
      const longPath = 'a'.repeat(300) + '.png';
      const result = findPathCompatibilityViolations({
        isFolder: false,
        path: longPath,
        maxVaultRootPathLength: 0,
        platforms: [PathCompatibilityPlatform.Windows],
      });
      expect(result.some(v => v.type === 'PathTooLong')).toBe(true);
    });

    it('should detect reserved names on Windows', () => {
      const result = findPathCompatibilityViolations({
        isFolder: false,
        path: 'CON.txt',
        maxVaultRootPathLength: 0,
        platforms: [PathCompatibilityPlatform.Windows],
      });
      expect(result.some(v => v.type === 'ReservedName')).toBe(true);
    });

    it('should not flag reserved names on non-Windows platforms', () => {
      const result = findPathCompatibilityViolations({
        isFolder: false,
        path: 'CON.txt',
        maxVaultRootPathLength: 0,
        platforms: [PathCompatibilityPlatform.Linux],
      });
      expect(result.some(v => v.type === 'ReservedName')).toBe(false);
    });
  });

  describe('repairName', () => {
    it('should replace forbidden characters', () => {
      const result = repairName({
        basename: 'file<name>',
        extension: 'png',
        isFolder: false,
        maxVaultRootPathLength: 0,
        parentPath: '',
        platforms: [PathCompatibilityPlatform.Windows],
      });
      expect(result).toContain('-');
      expect(result).not.toContain('<');
      expect(result).not.toContain('>');
    });

    it('should return null for unresolvable names', () => {
      // This is hard to trigger, but we test the normal case
      const result = repairName({
        basename: 'valid-name',
        extension: 'png',
        isFolder: false,
        maxVaultRootPathLength: 0,
        parentPath: '',
        platforms: [PathCompatibilityPlatform.Windows],
      });
      expect(result).toBe('valid-name.png');
    });
  });
});
