/**
 * Command: Review potentially unused attachments
 * Scans the vault for attachment files that are not referenced by any note.
 */

import { App, Notice } from 'obsidian';
import { auditVaultAttachments, generateAuditReportText } from '../services/vault-auditor';

export async function executeReviewUnusedAttachments(app: App): Promise<void> {
  const report = await auditVaultAttachments(app);
  const orphans = report.issues.filter(i => i.type === 'orphaned');
  if (orphans.length === 0) {
    new Notice('No orphaned attachments found.');
    } else {
    new Notice(`Found ${orphans.length} orphaned attachment(s).`);
    new Notice(generateAuditReportText(report));
  }
}
