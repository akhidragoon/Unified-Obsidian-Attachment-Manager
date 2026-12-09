/**
 * Command: Audit attachment links
 * Scans all notes for broken links, missing attachments, and misplaced files.
 */

import { App, Notice } from 'obsidian';
import { auditAttachmentLinks } from '../services/link-consistency';

export async function executeAuditAttachmentLinks(app: App): Promise<void> {
  await auditAttachmentLinks(app);
}
