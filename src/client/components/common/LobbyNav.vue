<template>
  <header class="lobby-nav" @keydown.esc="panel = undefined" ref="nav">
    <a class="lobby-brand" href="." aria-label="Terraforming Mars">
      <svg viewBox="0 0 56 48" width="48" height="42" aria-hidden="true">
        <circle cx="28" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="2" />
        <path fill="#ffc16a" d="M13 26a15 15 0 0 1 29-8L13 30zm2 7 28-12a15 15 0 0 1-28 12Z" />
        <path d="M10 26Q-6 44 31 25T43 13" fill="none" stroke="#fff4e3" stroke-width="2" />
      </svg>
      <span v-if="!home">Terraforming Mars</span>
    </a>
    <div class="lobby-tools">
      <button type="button" class="lobby-tool" :title="$t('Language')" :aria-expanded="panel === 'language'" @click="toggle('language')">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></svg>
        {{ preferences.values().lang.toUpperCase() }}
      </button>
      <button type="button" class="lobby-tool" :aria-label="$t('Player Settings')" :title="$t('Player Settings')" :aria-expanded="panel === 'settings'" @click="toggle('settings')">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h3m5 0h10M3 17h10m5 0h3" /><circle cx="8.5" cy="7" r="2.5" /><circle cx="15.5" cy="17" r="2.5" /></svg>
      </button>
    </div>
    <div v-if="panel === 'language'" class="lobby-languages"><LanguageSwitcher /></div>
    <PreferencesDialog v-if="panel === 'settings'" :preferencesManager="preferences" @okButtonClicked="panel = undefined" />
  </header>
</template>
<script setup lang="ts">
import {ref, onMounted, onBeforeUnmount} from 'vue';
import {PreferencesManager} from '@/client/utils/PreferencesManager';
import LanguageSwitcher from '@/client/components/LanguageSwitcher.vue';
import PreferencesDialog from '@/client/components/PreferencesDialog.vue';

defineProps<{home?: boolean}>();
const nav = ref<HTMLElement>();
const preferences = PreferencesManager.INSTANCE;
type Panel = 'language' | 'settings';
const panel = ref<Panel>();
function toggle(value: Panel) {
  panel.value = panel.value === value ? undefined : value;
}
function closeOutside(event: Event) {
  if (event.target instanceof Node && !nav.value?.contains(event.target)) {
    panel.value = undefined;
  }
}
onMounted(() => document.addEventListener('pointerdown', closeOutside));
onBeforeUnmount(() => document.removeEventListener('pointerdown', closeOutside));
</script>
