<template>
  <div class="room-seat">
    <div class="room-seat__line">
      <button class="seat-color" type="button" :aria-label="$t('Select a player colour')" :aria-expanded="expanded" @click="expanded = !expanded">
        <span :class="playerColorClass(player.color, 'bg')">{{ index + 1 }}</span>
      </button>
      <input class="seat-name" type="text" :placeholder="placeholder" :aria-label="placeholder" :value="player.name"
        @input="update({name: ($event.target as HTMLInputElement).value})">
      <label v-if="multiplayer" class="seat-bot">
        <input type="checkbox" :checked="player.bot" @change="update({bot: !player.bot})">
        <span v-i18n>Bot</span>
      </label>
      <button type="button" :aria-label="$t('Player options')" class="seat-toggle" :aria-expanded="expanded" @click="expanded = !expanded">
        <i class="icon icon-arrow-down"></i>
      </button>
    </div>
    <div v-if="expanded" class="room-seat__extras">
      <div class="seat-colors">
        <label v-for="color in PLAYER_COLORS" :key="color">
          <input type="radio" :name="'seat' + index" :value="color" :checked="player.color === color" :aria-label="$t(color[0].toUpperCase()+color.slice(1))" @change="update({color})">
          <span :class="playerColorClass(color, 'bg')"></span>
        </label>
      </div>
      <label v-if="allowBeginner">
        <input type="checkbox" :checked="player.beginner" @change="update({beginner: !player.beginner})">
        <span v-i18n>Beginner?</span>
      </label>
      <label>
        <span v-i18n>TR Boost</span>
        <input type="number" min="0" max="10" :value="player.handicap" @change="update({handicap: Number(($event.target as HTMLInputElement).value)})">
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue';
import {playerColorClass} from '@/common/utils/utils';
import {PLAYER_COLORS} from '@/common/Color';
import {NewPlayerModel} from '@/common/game/NewGameConfig';

defineProps<{
  index: number;
  placeholder: string;
  player: NewPlayerModel;
  multiplayer: boolean;
  allowBeginner: boolean;
}>();
const emit = defineEmits<{change: [value: Partial<NewPlayerModel>]}>();
const expanded = ref(false);
function update(value: Partial<NewPlayerModel>) {
  emit('change', value);
}
</script>
