import { defineStore } from 'pinia';
import { v4 as uuidv4 } from 'uuid';
import type { NotificationType } from '../types/index';
import { NOTIFICATION_COLORS } from '../utils/colors';
import type { NotificationConfig, Preset } from '../types';

export const useToastStore = defineStore('toast', {
	state: () => ({
		currentConfig: {
			type: 'success',
			title: 'Success!',
			message: 'Your changes have been saved successfully.',
			duration: 3000,
			position: 'top-right',
			backgroundColor: '#22c55e',
			textColor: '#FFFFFF',
			showIcon: true,
			showCloseButton: true,
			animation: 'slide',
		} as Omit<NotificationConfig, 'id'>,

		activeToasts: [] as NotificationConfig[],
		presets: JSON.parse(localStorage.getItem('toast-presets') || '[]') as Preset[],
	}),

	actions: {
		showNotification() {
			const id = Date.now().toString();
			const newToast = { ...this.currentConfig, id } as NotificationConfig;
			this.activeToasts.push(newToast);

			if (this.currentConfig.duration > 0) {
				setTimeout(() => this.removeToast(id), this.currentConfig.duration);
			}
		},

		removeToast(id: string) {
			this.activeToasts = this.activeToasts.filter((t) => t.id !== id);
		},

		savePreset(name: string) {
			const p: Preset = {
				id: uuidv4(),
				name,
				config: { ...this.currentConfig },
				createdAt: new Date().toISOString(),
			};
			this.presets.push(p);
			localStorage.setItem('toast-presets', JSON.stringify(this.presets));
		},

		deletePreset(id: string) {
			this.presets = this.presets.filter((p) => p.id !== id);
			localStorage.setItem('toast-presets', JSON.stringify(this.presets));
		},

		applyPreset(config: any) {
			this.currentConfig = { ...this.currentConfig, ...config };
		},
		setPersistence(isPersistent: boolean) {
			this.currentConfig.duration = isPersistent ? 0 : 3000;
		},
		updateType(newType: NotificationType) {
			this.currentConfig.type = newType;
			this.currentConfig = {
				...this.currentConfig,
				type: newType,
				backgroundColor: NOTIFICATION_COLORS[newType],
			};
		},
	},
});
