<template>
  <div class="start-screen">
    <LobbyNav home />
    <main class="start-menu">
      <h1 class="start-title"><span>Terraforming</span>Mars</h1>
      <a class="lobby-primary" href="new-game">
        <span v-i18n>New game</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 5 7 7-7 7m7-14 7 7-7 7" /></svg>
      </a>
      <button class="lobby-secondary" type="button" :aria-expanded="joining" @click="toggleJoin">
        <span v-i18n>Join game</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-8-8v16" /></svg>
      </button>
      <form class="start-join" v-if="joining" @submit.prevent="join">
        <input ref="invite" type="text" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false"
          v-model="link" :aria-label="$t('Invite link')" :placeholder="$t('Paste your personal link')" required @input="invalid = false">
        <button type="submit" class="lobby-primary" v-i18n>Join</button>
        <p v-if="invalid" role="alert" v-i18n>Use a player or spectator link from this server.</p>
      </form>
    </main>
    <footer class="start-links">
      <a href="cards" v-i18n>Cards list</a>
      <a href="https://boardgamegeek.com/boardgame/167791/terraforming-mars" rel="noopener noreferrer" target="_blank" v-i18n>Board game</a>
      <a :href="DISCORD_INVITE" rel="noopener noreferrer" target="_blank">Discord</a>
      <span :title="rawSettings.builtAt">{{ rawSettings.head }}</span>
    </footer>
  </div>
</template>
<script setup lang="ts">
import {nextTick, ref} from 'vue';
import LobbyNav from '@/client/components/common/LobbyNav.vue';
import {readInvitation} from '@/client/utils/invitation';
import rawSettings from '@/genfiles/settings.json';
import {DISCORD_INVITE} from '@/common/constants';

const joining = ref(false);
const link = ref('');
const invalid = ref(false);
const invite = ref<HTMLInputElement>();
async function toggleJoin() {
  joining.value = !joining.value;
  await nextTick();
  invite.value?.focus();
}
function join() {
  const target = readInvitation(link.value);
  if (target) {
    window.location.assign(target);
  } else {
    invalid.value = true;
  }
}
</script>
