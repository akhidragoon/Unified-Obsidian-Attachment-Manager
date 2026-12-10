/**
 * Command: Localize remote images in current note
 * Downloads remote images in the active markdown note and replaces references with local paths.
 */

import { App, Notice, TFile } from 'obsidian';
import { downloadAndReplaceImages, type DownloadResult } from '../services/image-downloader';
import { PreviewModal, PreviewData, PreviewChange } from '../ui/preview-modal';
import { RollbackManager } from '../services/rollback-manager';

export async function executeLocalizeCurrentNote(
  app: App,
  file: TFile,
  showNotice: boolean,
  rollbackManager?: RollbackManager | null
): Promise<void> {
  try {
    // Step 1: Preview mode - get list of what would be downloaded
    const previewResult = await downloadAndReplaceImages(
      app,
      file,
      false,
      rollbackManager,
      true // previewOnly
    ) as DownloadResult & { urlToLocal: Map<string, string> };

    const urlToLocal = previewResult.urlToLocal;
    if (!urlToLocal || urlToLocal.size === 0) {
      new Notice('No remote images found in this note.');
      return;
    }

    // Step 2: Show preview modal
    const references: PreviewChange[] = Array.from(urlToLocal.entries()).map(
      ([url, localPath]: [string, string]) => {
        const filename = url.split('/').pop() ?? url;
        return {
          type: 'image_download' as const,
          description: `${filename}`,
          url,
          originalPath: url,
          newPath: localPath,
        };
      }
    );

    const previewData: PreviewData = {
      title: 'Localize Remote Images',
      description: `Found ${references.length} remote image(s) in "${file.name}". Review the changes below:`,
      changes: references,
      confirmText: 'Download & Replace',
      cancelText: 'Cancel',
    };

    // Return a promise that resolves when user confirms or cancels
    await new Promise<void>((resolve, reject) => {
      const modal = new PreviewModal(app, previewData);
      modal.onConfirm(() => {
        resolve();
      });
      modal.onCancel(() => {
        reject(new Error('User cancelled'));
      });
      modal.open();
    });

    // Step 3: Actually download and replace
    const result = await downloadAndReplaceImages(app, file, showNotice, rollbackManager, false);
    if (result.total === 0) return;
    if (result.failed > 0) {
      new Notice(`Saved ${result.saved}/${result.total} images. ${result.failed} failed.`);
    } else {
      new Notice(`All ${result.saved} images saved locally.`);
    }
  } catch (e: unknown) {
    if ((e as Error).message === 'User cancelled') {
      return; // User cancelled, silently exit
    }
    const msg = e instanceof Error ? e.message : 'Unknown error';
    new Notice(`Failed to save images: ${msg}`);
  }
}
