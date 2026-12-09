/**
 * @file
 * Shared utility functions for attachment scanning and path operations.
 * Used by both vault-auditor.ts and link-consistency.ts.
 */

import { App, TAbstractFile, TFile, normalizePath } from 'obsidian';

/**
 * Check if a file is an attachment file (image, document, etc.)
 */
export function isAttachmentFile(file: TAbstractFile): boolean {
  if (!(file instanceof TFile)) {
    return false;
  }
  const ext = file.extension.toLowerCase();
  const attachmentExtensions = [
    'png', 'jpg', 'jpeg', 'gif', 'bmp', 'svg', 'webp', 'ico', 'tiff', 'tif', 'avif',
    'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'zip', 'epub',
    'mp3', 'mp4', 'wav', 'ogg', 'webm'
  ];
  return attachmentExtensions.includes(ext);
}

/**
 * Check if a path is within a given folder.
 */
export function isPathWithinFolder(filePath: string, folderPath: string): boolean {
  if (!folderPath) {
    return false;
  }
  const normalizedFolder = folderPath.endsWith('/') ? folderPath : `${folderPath}/`;
  return filePath.startsWith(normalizedFolder);
}

/**
 * Get the proper attachment folder for a note based on Obsidian's attachment folder setting.
 */
export function getProperAttachmentFolder(app: App, notePath: string): string {
  const vault = app.vault as unknown as Record<string, unknown>;
  const config = (vault['config'] ?? {}) as Record<string, unknown>;
  const attachmentBase = config['attachmentFolderPath'] as string | undefined;

  const noteDir = notePath.substring(0, notePath.lastIndexOf('/'));
  const noteName = notePath.split('/').pop()?.replace(/\.md$/, '') ?? '';

  const subPath = noteDir ? `${noteDir}/${noteName}` : noteName;

  if (!attachmentBase || attachmentBase === '/') {
    return subPath;
  }

  if (attachmentBase === './') {
    return noteDir ? `${noteDir}/${noteName}` : noteName;
  }

  if (attachmentBase.startsWith('./')) {
    const relative = attachmentBase.substring(2);
    const base = noteDir ? `${noteDir}/${relative}` : relative;
    return `${base}/${noteName}`;
  }

  return `${attachmentBase}/${subPath}`;
}
