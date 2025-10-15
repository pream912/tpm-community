<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-text-field
          v-model="search"
          label="Search churches by name, city, or area"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          hide-details
          single-line
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <v-list lines="two">
          <v-list-item
            v-for="church in filteredChurches"
            :key="church.id"
            :title="church.name"
            :subtitle="`${church.city}, ${church.area}`"
          >
            <template v-slot:prepend>
              <v-avatar color="grey-lighten-1">
                <v-icon color="white">mdi-church</v-icon>
              </v-avatar>
            </template>

            <template v-slot:append>
              <v-btn
                color="grey-lighten-1"
                icon="mdi-phone"
                variant="text"
                :href="`tel:${church.phone}`"
              ></v-btn>
            </template>
          </v-list-item>
        </v-list>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { churches } from '@/data/churches.js'

const search = ref('')

const filteredChurches = computed(() => {
  return churches.filter(church => {
    const searchTerm = search.value.toLowerCase()
    return (
      church.name.toLowerCase().includes(searchTerm) ||
      church.city.toLowerCase().includes(searchTerm) ||
      church.area.toLowerCase().includes(searchTerm)
    )
  })
})
</script>
