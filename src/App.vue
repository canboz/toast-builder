<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue';
import { useToastStore } from './stores/toastStore';
import { storeToRefs } from 'pinia';
import type { NotificationType, AnimationType } from './types/index';
import { getIcon } from './utils/icons';
import { getBgColor } from './utils/colors';
import { getPosLabel, formatConfigToCode } from './utils/stringUtils';
import CodeExporter from './components/CodeExporter.vue';
import LivePreview from './components/LivePreview.vue';
import { useTheme } from './composables/useTheme';

const store = useToastStore();
const { currentConfig, activeToasts, presets } = storeToRefs(store);
const { showNotification, removeToast, savePreset, deletePreset, applyPreset, setPersistence, updateType } = store;

const isPersistent = ref(false);
const presetNameInput = ref('');
const { isDarkMode, toggleTheme, initTheme } = useTheme();

const generatedCode = computed(() => formatConfigToCode(currentConfig.value));

const handleSave = () => {
	if (!presetNameInput.value.trim()) return;
	savePreset(presetNameInput.value);
	presetNameInput.value = '';
};

onMounted(() => {
	initTheme();
});
</script>

<template>
	<div class="builder-container">
		<div class="card panel">
			<h2>Configuration</h2>

			<div class="field">
				<label>Type</label>
				<div class="type-grid">
					<button
						v-for="t in ['success', 'error', 'warning', 'info'] as NotificationType[]"
						:key="t"
						:class="['type-card', { active: currentConfig.type === t }]"
						:style="{ '--btn-color': getBgColor(t) }"
						@click="updateType(t as NotificationType)"
					>
						<span class="type-icon" v-html="getIcon(t)"></span>
						<span class="type-label">{{ t.charAt(0).toUpperCase() + t.slice(1) }}</span>
					</button>
				</div>
			</div>

			<div class="input-group">
				<label class="input-label">Title</label>
				<input v-model="currentConfig.title" type="text" class="custom-input" placeholder="Enter title..." />
			</div>

			<div class="input-group">
				<label class="input-label">Message</label>
				<textarea
					v-model="currentConfig.message"
					class="custom-textarea"
					placeholder="Enter message..."
					rows="3"
				></textarea>
			</div>

			<div class="input-group">
				<div class="duration-header">
					<label class="input-label">Duration</label>
					<span class="duration-value">{{ currentConfig.duration / 1000 }}s</span>
				</div>

				<input
					type="range"
					v-model.number="currentConfig.duration"
					min="1000"
					max="10000"
					step="500"
					class="custom-slider"
					:disabled="isPersistent"
					:style="{ '--slider-color': getBgColor(currentConfig.type) }"
				/>

				<label class="checkbox-container">
					<input type="checkbox" v-model="isPersistent" @change="setPersistence(isPersistent)" />
					<span class="checkbox-label">Persistent (no auto-dismiss)</span>
				</label>
			</div>

			<div class="input-group">
				<label class="input-label">Position</label>
				<div class="position-grid">
					<button
						v-for="pos in [
							'top-left',
							'top-center',
							'top-right',
							'bottom-left',
							'bottom-center',
							'bottom-right',
						] as const"
						:key="pos"
						:class="['pos-card', { active: currentConfig.position === pos }]"
						@click="currentConfig.position = pos"
						type="button"
					>
						{{ getPosLabel(pos) }}
					</button>
				</div>
			</div>

			<div class="section-title">Style</div>
			<div class="style-grid">
				<div class="color-field">
					<label>Background</label>
					<div class="color-input-wrapper">
						<input type="color" v-model="currentConfig.backgroundColor" class="color-picker" />
						<input type="text" v-model="currentConfig.backgroundColor" class="color-text" />
					</div>
				</div>
				<div class="color-field">
					<label>Text Color</label>
					<div class="color-input-wrapper">
						<input type="color" v-model="currentConfig.textColor" class="color-picker" />
						<input type="text" v-model="currentConfig.textColor" class="color-text" />
					</div>
				</div>
			</div>

			<div class="section-title">Options</div>
			<div class="options-flex">
				<label class="checkbox-wrapper">
					<input type="checkbox" v-model="currentConfig.showIcon" />
					<span>Show Icon</span>
				</label>
				<label class="checkbox-wrapper">
					<input type="checkbox" v-model="currentConfig.showCloseButton" />
					<span>Show Close Button</span>
				</label>
			</div>

			<div class="section-title">Animation</div>
			<div class="animation-grid">
				<button
					v-for="anim in ['fade', 'slide', 'bounce'] as AnimationType[]"
					:key="anim"
					:class="['anim-btn', { active: currentConfig.animation === anim }]"
					@click="currentConfig.animation = anim"
				>
					{{ anim.charAt(0).toUpperCase() + anim.slice(1) }}
				</button>
			</div>
		</div>
		<div class="management-area">
			<div class="panel">
				<LivePreview :active-toasts="activeToasts" :current-config="currentConfig" @close="removeToast" />

				<button @click="showNotification" class="main-trigger-button">Show Notification</button>

				<div class="card preset-card">
					<h3>Saved Presets</h3>

					<div class="presets-list">
						<div v-for="p in presets" :key="p.id" class="preset-item" @click="applyPreset(p.config)">
							<div class="preset-info" @click="Object.assign(currentConfig, p.config)">
								<span class="preset-dot" :style="{ background: p.config.backgroundColor }"></span>
								<span class="preset-name">{{ p.name }}</span>
							</div>

							<button @click="deletePreset(p.id)" class="btn-delete">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="14"
									height="14"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
								>
									<path d="M3 6h18"></path>
									<path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
									<path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
								</svg>
							</button>
						</div>

						<div v-if="presets.length === 0" class="empty-list">No presets saved yet.</div>
					</div>
					<div class="preset-input-group">
						<input
							v-model="presetNameInput"
							placeholder="Preset name..."
							class="preset-field"
							@keyup.enter="handleSave"
						/>
						<button @click="handleSave" class="btn-save">Save</button>
					</div>
				</div>

				<CodeExporter :code="generatedCode" />
			</div>
		</div>

		<button @click="toggleTheme" class="theme-toggle-btn">
			<span v-if="isDarkMode">☀️ Light Mode</span>
			<span v-else>🌙 Dark Mode</span>
		</button>
	</div>
</template>
