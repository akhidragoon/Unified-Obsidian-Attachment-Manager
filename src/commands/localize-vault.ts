/**
 * Command: Localize remote images across vault
 * Downloads remote images from all markdown notes in the vault.
 */

import { App, Notice, TFolder } from 'obsidian';
import { saveImagesInFolder } from '../services/image-downloader';
import { RollbackManager } from '../services/rollback-manager';
import type { PluginSettings } from '../settings/settings';

export async function executeLocalizeVault(
  app: App,
  showNotice: boolean,
  settings: PluginSettings,
  rollbackManager?: RollbackManager | null
): Promise<void> {
  const root = app.vault.getAbstractFileByPath('/');
  if (root instanceof TFolder) {
    await saveImagesInFolder(app, root, showNotice, settings, rollbackManager);
  } else {
    new Notice('Could not access vault root');
  }
}
