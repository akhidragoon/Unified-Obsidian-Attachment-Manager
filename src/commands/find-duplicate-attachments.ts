/**
 * Command: Find duplicate attachments
 * Scans the vault for duplicate attachment files and reports them.
 */

import { App, Notice } from 'obsidian';
import { auditVaultAttachments, generateAuditReportText } from '../services/vault-auditor';

export async function executeFindDuplicateAttachments(app: App): Promise<void> {
  const report = await auditVaultAttachments(app);
  const duplicates = report.issues.filter(i => i.type === 'duplicate');
  if (duplicates.length === 0) {
    new Notice('No duplicate attachments found.');
    } else {
    new Notice(`Found ${duplicates.length} duplicate attachment group(s).`);
    new Notice(generateAuditReportText(report));
  }
}
