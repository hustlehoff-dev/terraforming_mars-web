<template>
  <div class="mission-top-controls">
    <MissionTrTrack :players="viewModel.players" :myColor="viewModel.color" :gameId="viewModel.id" :generation="viewModel.game.generation" />
    <MissionStandardProjects v-if="!placing" :actions="actions" :allProjects="viewModel.game.standardProjects" @select="emit('select', $event)" />
  </div>
</template>

<script setup lang="ts">
import {ViewModel} from '@/common/models/PlayerModel';
import {MissionQuickAction} from './MissionQuickAction';
import MissionTrTrack from './MissionTrTrack.vue';
import MissionStandardProjects from './MissionStandardProjects.vue';

defineProps<{viewModel: ViewModel, actions: ReadonlyArray<MissionQuickAction>, placing: boolean}>();
const emit = defineEmits<{select: [action: MissionQuickAction]}>();
</script>

<style scoped lang="less">
.mission-top-controls {
  position: absolute;
  z-index: 12;
  top: 6px;
  right: calc(var(--hud-right) + var(--hud-toolbar-width) + 12px);
  left: calc(var(--hud-right) + var(--hud-players-width) + 12px);
  display: flex;
  max-width: 1100px;
  margin-inline: auto;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  pointer-events: none;
}

// Keep the existing phone toolbar positioning; the TR rail is hidden there.
@media (max-width: 760px) {
  .mission-top-controls {
    position: static;
    display: contents;
  }
}
</style>
