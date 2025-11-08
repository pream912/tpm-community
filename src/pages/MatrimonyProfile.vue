<template>
  <v-container>
    <v-row v-if="profile">
      <v-col md="4">
        <v-img :src="profile.photograph_url" aspect-ratio="1"></v-img>
      </v-col>
      <v-col md="8">
        <h1>{{ profile.name }}</h1>
        <p>{{ profile.gender }}, {{ calculateAge(profile.date_of_birth) }} years old</p>
        <v-divider class="my-4"></v-divider>
        <v-row>
          <v-col md="6">
            <p><strong>Marital Status:</strong> {{ profile.marital_status }}</p>
            <p><strong>Height:</strong> {{ profile.height }} cm</p>
            <p><strong>Weight:</strong> {{ profile.weight }} kg</p>
            <p><strong>Education:</strong> {{ profile.education }}</p>
            <p><strong>Occupation:</strong> {{ profile.occupation }}</p>
            <p><strong>Income:</strong> {{ profile.income }}</p>
          </v-col>
          <v-col md="6">
            <p><strong>Living in:</strong> {{ profile.living_country }}</p>
            <p><strong>Native:</strong> {{ profile.native }}</p>
            <p><strong>Center:</strong> {{ profile.center }}</p>
            <p><strong>Local:</strong> {{ profile.local }}</p>
            <p><strong>Years in Fellowship:</strong> {{ profile.years_in_fellowship }}</p>
          </v-col>
        </v-row>
        <v-divider class="my-4"></v-divider>
        <h3>About</h3>
        <p>{{ profile.preferences }}</p>
      </v-col>
    </v-row>
    <v-row v-else>
      <v-col>
        <p>Loading profile...</p>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from 'axios';

export default {
  name: 'MatrimonyProfile',
  data() {
    return {
      profile: null,
    };
  },
  methods: {
    async fetchProfile() {
      try {
        const response = await axios.get(`/api/matrimony/profiles/${this.$route.params.id}`);
        this.profile = response.data.data;
      } catch (error) {
        console.error('Error fetching profile:', error);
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
    },
  },
  created() {
    this.fetchProfile();
  },
};
</script>
