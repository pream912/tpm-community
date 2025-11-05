<template>
  <v-list dense>
    <v-list-subheader>Variants</v-list-subheader>
    <v-list-item v-for="variant in variants" :key="variant.id">
      <v-list-item-title>{{ variant.version_name }} ({{ getLanguageName(variant.language_id) }})</v-list-item-title>
      <template v-slot:append>
        <!-- <v-btn v-if="variant.audio_hls_url" icon="mdi-play" @click="play(variant.audio_hls_url)"> -->
          <v-icon small class="mr-2" v-if="variant.audio_hls_url" icon="mdi-play" @click="play(variant.audio_hls_url)">mdi-play</v-icon>
        <!-- </v-btn> -->
        <!-- <v-btn icon small @click="edit(variant)"> -->
          <v-icon small @class="mr-2" @click="edit(variant)">mdi-pencil</v-icon>
        <!-- </v-btn> -->
        <v-icon small class="mr-2" v-if="!variant.is_pinned" @click="pin(variant)">mdi-pin</v-icon>
        <v-icon small class="mr-2" v-if="variant.is_pinned" @click="unpin(variant)">mdi-pin-off</v-icon>
      </template>
    </v-list-item>
  </v-list>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  variants: {
    type: Array,
    required: true,
  },
  languages: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(['play', 'edit', 'pin-version', 'unpin-version']);

const getLanguageName = (id) => {
  const lang = props.languages.find(l => l.id === id);
  return lang ? lang.name : 'Unknown';
};

const play = (url) => {
  emit('play', url);
};

const edit = (variant) => {
  emit('edit', variant);
};

const pin = (variant) => {
  emit('pin-version', variant);
};

const unpin = (variant) => {
  emit('unpin-version', variant);
};
</script>
