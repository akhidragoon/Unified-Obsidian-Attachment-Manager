/**
 * @file
 * Settings tab UI for Unified Attachment Manager.
 *
 * Provides the settings UI accessible via Settings → Unified Attachment Manager.
 */

import { App, Notice, Plugin, PluginSettingTab, Setting } from 'obsidian';
import { EmptyFolderBehavior, type PluginSettings, DEFAULT_SETTINGS } from '../settings/settings';

export interface UnifiedAttachmentManagerPlugin extends Plugin {
	settings: PluginSettings;
	saveSettings(): Promise<void>;
	registerFileSystemEvents(): void;
	pluginConflictDetector?: {
		getInstalledPlugins(): Promise<any[]>;
		getConflicts(plugins: any[]): any;
	} | null;
	showConflictNotice(): Promise<void>;
}

export class UnifiedAttachmentManagerSettingTab extends PluginSettingTab {
	plugin: UnifiedAttachmentManagerPlugin;

	constructor(app: App, plugin: UnifiedAttachmentManagerPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl).setName('Unified Attachment Manager').setHeading();

		// Conflict banner
		const conflictDetector = this.plugin.pluginConflictDetector;
		if (conflictDetector) {
			void conflictDetector.getInstalledPlugins().then((installedPlugins: any[]) => {
				const conflicts = conflictDetector.getConflicts(installedPlugins) as {
					hasActiveBlockingConflicts: boolean;
					hasActiveWarningConflicts: boolean;
				};
				if (conflicts.hasActiveBlockingConflicts || conflicts.hasActiveWarningConflicts) {
					new Setting(containerEl)
						.setName('Plugin Conflicts')
						.setDesc('Some plugins may conflict with this one')
						.addButton((btn: any) => {
							btn.setButtonText('View Details');
							btn.onClick(async () => {
								await this.plugin.showConflictNotice();
							});
						});
				}
			});
		}

		// Feature toggles (all off by default)
		new Setting(containerEl)
			.setName('Should handle renames')
			.setDesc('Whether renaming a note rewrites links pointing at its old name. Off by default.')
			.addToggle((toggle: any) => {
				toggle.setValue(this.plugin.settings.shouldHandleRenames);
				toggle.onChange(async (value: boolean) => {
					this.plugin.settings.shouldHandleRenames = value;
					await this.plugin.saveSettings();
					if (value) {
						this.plugin.registerFileSystemEvents();
					}
				});
			});

		new Setting(containerEl)
			.setName('Should update file name aliases')
			.setDesc('Whether renaming a note rewrites the display text of links that pointed at its old name.')
			.addToggle((toggle: any) => {
				toggle.setValue(this.plugin.settings.shouldUpdateFileNameAliases);
				toggle.onChange(async (value: boolean) => {
					this.plugin.settings.shouldUpdateFileNameAliases = value;
					await this.plugin.saveSettings();
				});
			});

		new Setting(containerEl)
			.setName('Should rename attachment folder')
			.setDesc('Whether renaming a note also renames or moves its attachment folder alongside it.')
			.addToggle((toggle: any) => {
				toggle.setValue(this.plugin.settings.shouldRenameAttachmentFolder);
				toggle.onChange(async (value: boolean) => {
					this.plugin.settings.shouldRenameAttachmentFolder = value;
					await this.plugin.saveSettings();
				});
			});

		new Setting(containerEl)
			.setName('Should rename attachment files')
			.setDesc('Whether renaming a note also renames the attachment files that travel with it.')
			.addToggle((toggle: any) => {
				toggle.setValue(this.plugin.settings.shouldRenameAttachmentFiles);
				toggle.onChange(async (value: boolean) => {
					this.plugin.settings.shouldRenameAttachmentFiles = value;
					await this.plugin.saveSettings();
				});
			});

		new Setting(containerEl)
			.setName('Should handle deletions')
			.setDesc('Whether deleting a note also deletes the attachments only that note referenced.')
			.addToggle((toggle: any) => {
				toggle.setValue(this.plugin.settings.shouldHandleDeletions);
				toggle.onChange(async (value: boolean) => {
					this.plugin.settings.shouldHandleDeletions = value;
					await this.plugin.saveSettings();
					if (value) {
						this.plugin.registerFileSystemEvents();
					}
				});
			});

		new Setting(containerEl)
			.setName('Empty folder behavior')
			.setDesc('What to do with a folder a deletion or a move has left empty.')
			.addDropdown((dropdown: any) => {
				dropdown.addOptions({
					keep: 'Keep',
					delete: 'Delete',
					'delete-with-empty-parents': 'Delete with empty parents'
				});
				dropdown.setValue(this.plugin.settings.emptyFolderBehavior);
				dropdown.onChange(async (value: EmptyFolderBehavior) => {
					this.plugin.settings.emptyFolderBehavior = value;
					await this.plugin.saveSettings();
				});
			});

		new Setting(containerEl)
			.setName('Should delete empty note folders')
			.setDesc('Whether the folder a deleted note leaves empty is deleted too.')
			.addToggle((toggle: any) => {
				toggle.setValue(this.plugin.settings.shouldDeleteEmptyNoteFolders);
				toggle.onChange(async (value: boolean) => {
					this.plugin.settings.shouldDeleteEmptyNoteFolders = value;
					await this.plugin.saveSettings();
				});
			});

		new Setting(containerEl)
			.setName('Should rescue shared attachments')
			.setDesc('Whether an attachment that survives a deletion is moved into the adopting note\'s attachment folder.')
			.addToggle((toggle: any) => {
				toggle.setValue(this.plugin.settings.shouldRescueSharedAttachments);
				toggle.onChange(async (value: boolean) => {
					this.plugin.settings.shouldRescueSharedAttachments = value;
					await this.plugin.saveSettings();
				});
			});

		new Setting(containerEl)
			.setName('Show progress notices')
			.setDesc('Display notices during image downloading')
			.addToggle((toggle: any) => {
				toggle.setValue(this.plugin.settings.showProgress ?? true);
				toggle.onChange(async (value: boolean) => {
					this.plugin.settings.showProgress = value;
					await this.plugin.saveSettings();
				});
			});

		// Import/Export settings
		new Setting(containerEl)
			.setName('Import/Export Settings')
			.setDesc('Export or import plugin settings')
			.addButton((btn: any) => {
				btn.setButtonText('Export Settings');
				btn.onClick(() => {
					const settingsJson = JSON.stringify(this.plugin.settings, null, 2);
					const blob = new Blob([settingsJson], { type: 'application/json' });
					const url = URL.createObjectURL(blob);
					const a = document.createElement('a');
					a.href = url;
					a.download = 'unified-attachment-manager-settings.json';
					a.click();
					URL.revokeObjectURL(url);
					new Notice('Settings exported to unified-attachment-manager-settings.json');
				});
			})
			.addButton((btn: any) => {
				btn.setButtonText('Import Settings');
				btn.onClick(() => {
					const input = document.createElement('input');
					input.type = 'file';
					input.accept = '.json';
					input.onchange = async (event: any) => {
						const file = event.target.files[0];
						if (!file) return;
						const text = await file.text();
						try {
							const imported = JSON.parse(text) as PluginSettings;
							// Validate it has expected fields
							if (imported.attachmentFolder !== undefined) {
								this.plugin.settings = { ...DEFAULT_SETTINGS, ...imported };
								await this.plugin.saveSettings();
								new Notice('Settings imported successfully');
								this.display(); // Re-render settings tab
							} else {
								new Notice('Invalid settings file');
							}
						} catch (e) {
							new Notice('Failed to import settings: invalid JSON');
						}
					};
					input.click();
				});
			});
	}
}
