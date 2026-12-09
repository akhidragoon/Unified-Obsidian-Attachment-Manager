/**
 * Unit tests for Attachment Utils
 */

import { describe, it, expect } from 'vitest';
import { TFile } from 'obsidian';
import {
  isAttachmentFile,
  isPathWithinFolder,
  getProperAttachmentFolder,
} from '../../src/services/attachment-utils';

describe('Attachment Utils', () => {
  describe('isAttachmentFile', () => {
    it('should return true for image files', () => {
      const file = new TFile('image.png');
      file.extension = 'png';
      expect(isAttachmentFile(file)).toBe(true);
    });

    it('should return false for non-attachment files', () => {
      const file = new TFile('note.md');
      file.extension = 'md';
      expect(isAttachmentFile(file)).toBe(false);
    });

    it('should return false for non-TFile objects', () => {
      const notAFile = { name: 'test.txt' } as any;
      expect(isAttachmentFile(notAFile)).toBe(false);
    });
  });

  describe('isPathWithinFolder', () => {
    it('should return true for paths within folder', () => {
      expect(isPathWithinFolder('folder/file.png', 'folder')).toBe(true);
      expect(isPathWithinFolder('folder/subfolder/file.png', 'folder')).toBe(true);
    });

    it('should return false for paths outside folder', () => {
      expect(isPathWithinFolder('other/file.png', 'folder')).toBe(false);
      expect(isPathWithinFolder('file.png', 'folder')).toBe(false);
    });

    it('should return false for empty folder path', () => {
      expect(isPathWithinFolder('file.png', '')).toBe(false);
    });
  });

  describe('getProperAttachmentFolder', () => {
    it('should return note directory for root attachment folder', () => {
      const app = { vault: { config: {} } } as any;
      const result = getProperAttachmentFolder(app, 'notes/note.md');
      expect(result).toBe('notes/note');
    });

    it('should return attachment folder for custom config', () => {
      const app = {
        vault: {
          config: { attachmentFolderPath: 'attachments' },
        },
      } as any;
      const result = getProperAttachmentFolder(app, 'notes/note.md');
      expect(result).toBe('attachments/notes/note');
    });
  });
});
