/**
 * Command: Localize remote images in folder
 * Displays a notice directing users to use the folder context menu.
 */

import { App, Notice } from 'obsidian';

export async function executeLocalizeFolder(
  app: App,
  showNotice: boolean
): Promise<void> {
  if (showNotice) {
    new Notice('Use the context menu on a folder to localize images in that folder');
  }
}
