<template>
  <v-container fluid>
    <v-row>
      <v-col cols="6">
        <v-textarea
          :model-value="modelValue"
          @update:model-value="emitUpdate"
          label="Markdown Content"
          auto-grow
          variant="outlined"
          rows="15"
        ></v-textarea>
      </v-col>
      <v-col cols="6">
        <div class="preview-pane" v-html="renderedMarkdown"></div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue';
import { marked } from 'marked';

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue']);

const renderedMarkdown = computed(() => {
  return marked(props.modelValue);
});

const emitUpdate = (value) => {
  emit('update:modelValue', value);
};
</script>

<style scoped>
.preview-pane {
  border: 1px solid #ccc;
  padding: 1rem;
  min-height: 300px;
  height: 100%;
  overflow-y: auto;
  background-color: #f5f5f5;
}
</style>
