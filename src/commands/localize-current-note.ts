/**
 * Command: Localize remote images in current note
 * Downloads remote images in the active markdown note and replaces references with local paths.
 */

import { App, Notice, TFile } from 'obsidian';
import { downloadAndReplaceImages } from '../services/image-downloader';

export async function executeLocalizeCurrentNote(
  app: App,
  file: TFile,
  showNotice: boolean,
  rollbackManager?: any
): Promise<void> {
  try {
    const result = await downloadAndReplaceImages(app, file, showNotice, rollbackManager);
    if (result.total === 0) return;
    if (result.failed > 0) {
      new Notice(`Saved ${result.saved}/${result.total} images. ${result.failed} failed.`);
    } else {
      new Notice(`All ${result.saved} images saved locally.`);
    }
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Unknown error';
    new Notice(`Failed to save images: ${msg}`);
  }
}
