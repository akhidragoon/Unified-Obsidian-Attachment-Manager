/**
 * Unit tests for Rollback Manager
 */

import { describe, it, expect } from 'vitest';
import { RollbackManager } from '../../src/services/rollback-manager';

describe('Rollback Manager', () => {
  describe('addEntry', () => {
    it('should add rollback entries', () => {
      const rm = new RollbackManager({} as any);
      rm.recordModify('test.md', 'old content', 'Test modification');
      expect(rm.getHistory()).toHaveLength(1);
    });

    it('should maintain history order (most recent first)', () => {
      const rm = new RollbackManager({} as any);
      rm.recordModify('op1.md', 'old1', 'First');
      rm.recordModify('op2.md', 'old2', 'Second');
      expect(rm.getHistory()).toHaveLength(2);
      expect(rm.getHistory()[0]!.description).toBe('Second');
      expect(rm.getHistory()[1]!.description).toBe('First');
    });

    it('should respect maxHistory limit', () => {
      const rm = new RollbackManager({} as any, 2);
      rm.recordModify('op1.md', 'old1', 'First');
      rm.recordModify('op2.md', 'old2', 'Second');
      rm.recordModify('op3.md', 'old3', 'Third');
      expect(rm.getHistory()).toHaveLength(2);
    });
  });

  describe('undo', () => {
    it('should return error when no operations to undo', async () => {
      const rm = new RollbackManager({} as any);
      const result = await rm.undo();
      expect(result.undone).toBe(false);
      expect(result.error).toBe('No operations to undo.');
    });

    it('should undo modify operation', async () => {
      const rm = new RollbackManager({ vault: { getAbstractFileByPath: () => undefined } } as any);
      rm.recordModify('test.md', 'original content', 'Test modification');
      // Undo will fail because file doesn't exist in mock vault, but
      // the operation should be removed from history
      const result = await rm.undo();
      expect(result.undone).toBe(false);
      expect(result.error).toContain('File not found');
      // The operation should have been removed from history
      expect(rm.getHistory()).toHaveLength(0);
    });

    it('should clear history', () => {
      const rm = new RollbackManager({} as any);
      rm.recordModify('test.md', 'old', 'Test');
      rm.clear();
      expect(rm.getHistory()).toHaveLength(0);
    });

    it('should track undoable count', () => {
      const rm = new RollbackManager({} as any);
      expect(rm.undoableCount).toBe(0);
      rm.recordModify('test.md', 'old', 'Test');
      expect(rm.undoableCount).toBe(1);
    });
  });
});
