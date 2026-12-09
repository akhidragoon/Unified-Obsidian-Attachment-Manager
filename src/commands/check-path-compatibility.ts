/**
 * Command: Check path compatibility
 * Scans all vault files for path compatibility issues across platforms.
 */

import { App, Notice, TFolder } from 'obsidian';
import { findPathCompatibilityViolations, PathCompatibilityPlatform } from '../services/path-compatibility';

export async function executeCheckPathCompatibility(app: App): Promise<void> {
  const platforms: PathCompatibilityPlatform[] = [
    PathCompatibilityPlatform.Windows,
    PathCompatibilityPlatform.Android,
    PathCompatibilityPlatform.Linux,
    PathCompatibilityPlatform.MacOs,
    PathCompatibilityPlatform.Ios
  ];
  let totalViolations = 0;
  for (const file of app.vault.getAllLoadedFiles()) {
    const violations = findPathCompatibilityViolations({
      isFolder: file instanceof TFolder,
      maxVaultRootPathLength: 0,
      path: file.path,
      platforms
    });
    totalViolations += violations.length;
  }
  new Notice(`Found ${totalViolations} path compatibility issue(s)`);
}
