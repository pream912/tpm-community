<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-text-field
          v-model="search"
          label="Search audio"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          hide-details
          single-line
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col v-for="track in filteredAudio" :key="track.id" cols="12" sm="6" md="4">
        <v-card @click="playTrack(track)">
          <v-img :src="track.cover" height="200px"></v-img>
          <v-card-title>{{ track.title }}</v-card-title>
          <v-card-subtitle>{{ track.artist }}</v-card-subtitle>
        </v-card>
      </v-col>
    </v-row>

    <v-footer app class="bg-grey-lighten-1">
      <v-row justify="center" no-gutters>
        <v-col class="text-center" cols="12">
          <v-card v-if="currentTrack" class="pa-4">
            <v-row>
              <v-col cols="2">
                <v-img :src="currentTrack.cover" height="64px"></v-img>
              </v-col>
              <v-col cols="8">
                <div>{{ currentTrack.title }}</div>
                <div>{{ currentTrack.artist }}</div>
                <v-progress-linear :model-value="progress" :max="currentTrack.duration"></v-progress-linear>
              </v-col>
              <v-col cols="2">
                <v-btn icon @click="playing = !playing">
                  <v-icon>{{ playing ? 'mdi-pause' : 'mdi-play' }}</v-icon>
                </v-btn>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-footer>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { audio } from '@/data/audio.js'

const search = ref('')
const currentTrack = ref(null)
const playing = ref(false)
const progress = ref(0)

const filteredAudio = computed(() => {
  return audio.filter(track => {
    return track.title.toLowerCase().includes(search.value.toLowerCase())
  })
})

function playTrack(track) {
  currentTrack.value = track
  playing.value = true
  // Simulate progress
  setInterval(() => {
    if (progress.value < currentTrack.value.duration) {
      progress.value++
    } else {
      progress.value = 0
    }
  }, 1000)
}
</script>
