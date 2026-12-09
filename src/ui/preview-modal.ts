/**
 * @file
 * Preview Modal for showing changes before they are applied.
 * Allows users to review what will be changed before confirming.
 */

import { App, Modal, Setting } from 'obsidian';

export interface PreviewChange {
	type: 'image_download' | 'link_rewrite' | 'attachment_move' | 'attachment_delete';
	description: string;
	originalPath?: string;
	newPath?: string;
	url?: string;
}

export interface PreviewData {
	title: string;
	description: string;
	changes: PreviewChange[];
	confirmText: string;
	cancelText: string;
}

export class PreviewModal extends Modal {
	private confirmCallback: (() => void) | null = null;
	private cancelCallback: (() => void) | null = null;

	constructor(app: App, data: PreviewData) {
		super(app);
		this.render(data);
	}

	private render(data: PreviewData): void {
		const { containerEl } = this;
		containerEl.empty();

		// Title
		const titleEl = containerEl.createEl('h2', { text: data.title });

		// Description
		containerEl.createEl('p', { text: data.description });

		// Changes list
		if (data.changes.length === 0) {
			containerEl.createEl('p', { text: 'No changes to preview.' });
		} else {
			const listEl = containerEl.createEl('ul');
			listEl.addClass('preview-list');

			for (const change of data.changes) {
				const itemEl = listEl.createEl('li');
				itemEl.addClass('preview-item');

				const typeBadge = itemEl.createEl('span', {
					text: change.type,
					cls: 'preview-type-badge',
				});

				const descEl = itemEl.createEl('div', { text: change.description });
				descEl.addClass('preview-description');

				if (change.originalPath && change.newPath) {
					const pathEl = itemEl.createEl('div', { text: `${change.originalPath} → ${change.newPath}` });
					pathEl.addClass('preview-path');
				} else if (change.url) {
					const urlEl = itemEl.createEl('div', { text: change.url });
					urlEl.addClass('preview-url');
				}
			}
		}

		// Buttons
		const buttonContainer = containerEl.createEl('div', { cls: 'modal-button-container' });

		const cancelBtn = buttonContainer.createEl('button', { text: data.cancelText || 'Cancel' });
		cancelBtn.addEventListener('click', () => {
			this.cancelCallback?.();
			this.close();
		});

		const confirmBtn = buttonContainer.createEl('button', { text: data.confirmText || 'Apply Changes' });
		confirmBtn.addClass('mod-cta');
		confirmBtn.addEventListener('click', () => {
			this.confirmCallback?.();
			this.close();
		});
	}

	onConfirm(callback: () => void): void {
		this.confirmCallback = callback;
	}

	onCancel(callback: () => void): void {
		this.cancelCallback = callback;
	}
}
