<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Search Matrimony Profiles</h1>
      </v-col>
    </v-row>
    <v-expansion-panels>
      <v-expansion-panel>
        <v-expansion-panel-title>Filters</v-expansion-panel-title>
        <v-expansion-panel-text>
          <v-row>
            <v-col md="4">
              <v-select v-model="filters.gender" :items="['Male', 'Female']" label="Gender"></v-select>
            </v-col>
            <v-col md="4">
              <v-range-slider v-model="filters.age_range" label="Age Range" thumb-label min="18" max="70"></v-range-slider>
            </v-col>
            <v-col md="4">
              <v-range-slider v-model="filters.height_range" label="Height Range (cm)" thumb-label min="120" max="220"></v-range-slider>
            </v-col>
            <v-col md="4">
              <v-range-slider v-model="filters.income_range" label="Income Range" thumb-label min="0" max="1000000"></v-range-slider>
            </v-col>
          </v-row>
          <v-btn @click="search">Search</v-btn>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
    <v-row>
      <v-col v-for="profile in profiles" :key="profile.id" md="4">
        <router-link :to="`/matrimony/profiles/${profile.id}`" class="text-decoration-none">
          <v-card>
            <v-img :src="profile.photograph_url" height="200px"></v-img>
            <v-card-title>{{ profile.name }}</v-card-title>
            <v-card-subtitle>{{ profile.gender }}, {{ calculateAge(profile.date_of_birth) }} years old</v-card-subtitle>
            <v-card-text>
              <div>Height: {{ profile.height }} cm</div>
              <div>Occupation: {{ profile.occupation }}</div>
              <div>Living in: {{ profile.living_country }}</div>
            </v-card-text>
          </v-card>
        </router-link>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from 'axios';

export default {
  name: 'MatrimonySearch',
  data() {
    return {
      loading: false,
      error: null,
      profiles: [],
      filters: {
        gender: null,
        age_range: [18, 70],
        height_range: [120, 220],
        income_range: [0, 1000000]
      }
    };
  },
  methods: {
    async search() {
      this.loading = true;
      this.error = null;
      try {
        const params = {
          gender: this.filters.gender,
          min_age: this.filters.age_range[0],
          max_age: this.filters.age_range[1],
          min_height: this.filters.height_range[0],
          max_height: this.filters.height_range[1],
          min_income: this.filters.income_range[0],
          max_income: this.filters.income_range[1]
        };
        const response = await axios.get('/api/matrimony/profiles', { params });
        this.profiles = response.data.data;
      } catch (error) {
        this.error = 'Error fetching profiles.';
        console.error(error);
      } finally {
        this.loading = false;
      }
    },
    calculateAge(dateOfBirth) {
      const dob = new Date(dateOfBirth);
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const m = today.getMonth() - dob.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
      }
      return age;
    }
  },
  created() {
    this.search();
  }
};
</script>
