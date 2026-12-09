/**
 * Command: Normalize Unicode names
 * Normalizes non-NFC Unicode filenames to NFC to prevent sync conflicts.
 */

import { App, Notice } from 'obsidian';
import { normalizeAllFileNames } from '../services/unicode-name-normalizer';

export async function executeNormalizeUnicodeNames(app: App): Promise<void> {
  const result = await normalizeAllFileNames(app);
  new Notice(
    `Normalized ${result.normalized} file(s). ` +
    `${result.collisions} collision(s), ${result.errors.length} error(s).`
  );
}
