<template>
  <div id="game-home" class="lobby-page">
    <LobbyNav />
    <main class="game-room">
      <h1 v-i18n>Invite players</h1>
      <p class="lobby-note" v-i18n>Send each player their own link. Keep this page for yourself.</p>
      <div class="game-room__content">
        <div class="game-room__head">
          <h2 v-i18n>Players</h2>
          <span><span v-i18n>Players online</span> <b>{{ humans.filter(isOnline).length }} / {{ humans.length }}</b></span>
        </div>
        <section :aria-label="$t('Players')">
          <div class="invite-row" v-for="(player, index) in game.players" :key="player.id">
            <span class="invite-row__color" :class="playerColorClass(player.color, 'bg')">{{ index + 1 }}</span>
            <div class="invite-row__identity">
              <strong>{{ player.name }}</strong>
              <small v-if="player.bot" v-i18n>Bot</small>
              <small v-else :class="{'is-online': isOnline(player)}">{{ isOnline(player) ? $t('In game') : $t('Waiting') }}</small>
            </div>
            <InviteLink v-if="!player.bot" :participant="player.id" :name="player.name" />
          </div>
        </section>
        <div class="invite-row invite-row--watch">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12Q12 -3 22 12 12 27 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>
          <strong v-i18n>Spectator</strong>
          <InviteLink :participant="game.spectatorId" :name="$t('Spectator')" spectator />
        </div>
        <PurgeWarning :expectedPurgeTimeMs="game.expectedPurgeTimeMs" />
        <details class="room-fold">
          <summary><span v-i18n>Game settings</span><small class="capitalized">{{ $t(game.gameOptions.boardName) }}</small></summary>
          <GameSetupDetail :gameOptions="game.gameOptions" :playerNumber="game.players.length" :lastSoloGeneration="game.lastSoloGeneration" />
        </details>
      </div>
    </main>
  </div>
</template>
<script setup lang="ts">
import {computed, onBeforeUnmount, onMounted, ref} from 'vue';
import {SimpleGameModel} from '@/common/models/SimpleGameModel';
import PurgeWarning from '@/client/components/common/PurgeWarning.vue';
import LobbyNav from '@/client/components/common/LobbyNav.vue';
import InviteLink from '@/client/components/common/InviteLink.vue';
import {playerColorClass} from '@/common/utils/utils';
import GameSetupDetail from '@/client/components/GameSetupDetail.vue';
import {setDocumentTitle} from '../utils/documentTitle';
import {paths} from '@/common/app/paths';

const props = defineProps<{game: SimpleGameModel}>();
type Seat = SimpleGameModel['players'][number];
const humans = computed(() => props.game.players.filter((seat) => !seat.bot));
const online = ref(new Set<string>());
let timer: number | undefined;
const controller = new AbortController();
function isOnline(player: Seat) {
  return online.value.has(player.id);
}
function showPresence(model: SimpleGameModel) {
  online.value = new Set(model.players.filter((p) => p.seenAgoMs !== undefined && p.seenAgoMs >= 0 && p.seenAgoMs < 20_000).map((p) => p.id));
}
async function refreshSeen() {
  try {
    const response = await fetch(`${paths.API_GAME}?id=${props.game.id}`, {signal: controller.signal, cache: 'no-store'});
    if (response.ok) {
      showPresence(await response.json());
    }
  } catch {
    // Keep the last known statuses on an intermittent connection.
  } finally {
    if (!controller.signal.aborted) {
      timer = window.setTimeout(refreshSeen, 5000);
    }
  }
}
onMounted(() => {
  setDocumentTitle(props.game.name);
  showPresence(props.game);
  timer = window.setTimeout(refreshSeen, 5000);
});
onBeforeUnmount(() => {
  controller.abort();
  window.clearTimeout(timer);
});
</script>
