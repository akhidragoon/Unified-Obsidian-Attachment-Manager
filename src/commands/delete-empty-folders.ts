/**
 * Command: Delete empty folders
 * Deletes empty folders left behind by deletions or moves.
 */

import { App, Notice } from 'obsidian';
import { deleteEmptyFolders, EmptyFolderBehavior } from '../services/empty-folder-deletion';

export async function executeDeleteEmptyFolders(
  app: App,
  showNotice: boolean,
  settings: { emptyFolderBehavior: EmptyFolderBehavior; isPathIgnored?: (path: string, isFolder?: boolean) => boolean },
  rollbackManager?: any
): Promise<void> {
  const abortSignal = new AbortController().signal;
  await deleteEmptyFolders({
    abortSignal,
    app,
    emptyFolderBehavior: settings.emptyFolderBehavior,
    isPathIgnored: (path: string, isFolder?: boolean) => settings.isPathIgnored?.(path, isFolder) ?? false,
    pluginNoticeComponent: app as any
  });
}
