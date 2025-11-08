<template>
  <v-list dense>
    <v-list-subheader>Versions</v-list-subheader>
    <v-list-item v-for="version in versions" :key="version.id">
      <v-list-item-title>{{ version.version_name }} ({{ getLanguageName(version.language_id) }})</v-list-item-title>
      <template v-slot:append>
        <v-icon small class="mr-2" @click="edit(version)">mdi-pencil</v-icon>
        <v-icon small @click="deleteVersion(version)">mdi-delete</v-icon>
      </template>
    </v-list-item>
  </v-list>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  versions: {
    type: Array,
    required: true,
  },
  languages: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(['edit', 'delete-version']);

const getLanguageName = (id) => {
  const lang = props.languages.find(l => l.id === id);
  return lang ? lang.name : 'Unknown';
};

const edit = (version) => {
  emit('edit', version);
};

const deleteVersion = (version) => {
  emit('delete-version', version);
};
</script>
