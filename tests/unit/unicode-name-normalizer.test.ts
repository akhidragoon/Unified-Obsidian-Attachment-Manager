/**
 * Unit tests for Unicode Name Normalizer
 */

import { describe, it, expect } from 'vitest';
import {
  isUnicodeNormalized,
  getName,
  getParentPath,
  joinPath,
  normalizeFileName,
  normalizeAllFileNames,
} from '../../src/services/unicode-name-normalizer';

describe('Unicode Name Normalizer', () => {
  describe('isUnicodeNormalized', () => {
    it('should return true for NFC normalized strings', () => {
      expect(isUnicodeNormalized('hello')).toBe(true);
      expect(isUnicodeNormalized('café')).toBe(true);
    });

    it('should return false for decomposed Unicode', () => {
      const decomposed = 'e\u0301'; // e + combining acute accent
      expect(isUnicodeNormalized(decomposed)).toBe(false);
    });
  });

  describe('getName', () => {
    it('should extract filename from path', () => {
      expect(getName('folder/file.png')).toBe('file.png');
      expect(getName('file.png')).toBe('file.png');
      expect(getName('a/b/c/d.txt')).toBe('d.txt');
    });
  });

  describe('getParentPath', () => {
    it('should extract parent directory from path', () => {
      expect(getParentPath('folder/file.png')).toBe('folder');
      expect(getParentPath('file.png')).toBe('');
      expect(getParentPath('a/b/c.txt')).toBe('a/b');
    });
  });

  describe('joinPath', () => {
    it('should join parent and name', () => {
      expect(joinPath('folder', 'file.png')).toBe('folder/file.png');
      expect(joinPath('', 'file.png')).toBe('file.png');
    });
  });
});
