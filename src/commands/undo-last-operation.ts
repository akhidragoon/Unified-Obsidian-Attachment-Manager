/**
 * Command: Undo last operation
 * Reverses the most recent vault-modifying operation recorded by the rollback manager.
 */

import { App, Notice } from 'obsidian';
import { RollbackManager } from '../services/rollback-manager';

export async function executeUndoLastOperation(
  app: App,
  rollbackManager: RollbackManager | null | undefined
): Promise<void> {
  if (!rollbackManager) {
    new Notice('Rollback manager not initialized.');
    return;
  }
  const result = await rollbackManager.undo();
  if (result.undone && result.undoneEntry) {
    new Notice(`Undone: ${result.undoneEntry.description}`);
  } else if (result.error) {
    new Notice(result.error);
  } else {
    new Notice('No operations to undo.');
  }
}
