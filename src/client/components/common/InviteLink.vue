<template>
  <button type="button" class="lobby-secondary invite-copy" :aria-label="$t('Copy link') + ' · ' + name"
    :class="{'is-copied': copied}" @click="copy" aria-live="polite">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path v-if="copied" d="m3 12 6 6L21 5" />
      <path v-else d="M9 15h-2a5 5 0 0 1 0-10h4m4 4h2a5 5 0 0 1 0 10h-4M7 12h10" />
    </svg>
    {{ copied ? $t('Copied!') : $t('Copy link') }}
  </button>
  <a :class="spectator ? 'lobby-secondary' : 'lobby-primary'" :href="link"
    :aria-label="(spectator ? $t('Watch') : $t('Play')) + ' · ' + name">
    {{ spectator ? $t('Watch') : $t('Play') }}
  </a>
  <label v-if="manual" class="invite-manual">
    <span v-i18n>Copy manually</span>
    <input ref="field" readonly :value="link" @click="field?.select()">
  </label>
</template>

<script setup lang="ts">
import {computed, onBeforeUnmount, nextTick, ref} from 'vue';
import {ParticipantId} from '@/common/Types';
import {participantUrl, copyInvitation} from '@/client/utils/invitation';
const props = defineProps<{participant: ParticipantId; name: string; spectator?: boolean}>();
const link = computed(() => participantUrl(props.participant));
const field = ref<HTMLInputElement>();
const copied = ref(false);
const manual = ref(false);
let timer: number | undefined;
async function copy() {
  window.clearTimeout(timer);
  copied.value = await copyInvitation(link.value);
  manual.value = !copied.value;
  if (copied.value) {
    timer = window.setTimeout(() => {
      copied.value = false;
    }, 2500);
  } else {
    await nextTick();
    field.value?.select();
  }
}
onBeforeUnmount(() => window.clearTimeout(timer));
</script>
