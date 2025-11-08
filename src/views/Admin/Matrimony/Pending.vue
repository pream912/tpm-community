<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Pending Matrimony Profiles</h1>
        <v-data-table
          :headers="headers"
          :items="profiles"
          :loading="loading"
        >
          <template v-slot:item.actions="{ item }">
            <v-btn small @click="approveProfile(item.id)">Approve</v-btn>
            <v-btn small color="red" @click="rejectProfile(item.id)">Reject</v-btn>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from 'axios';

export default {
  name: 'PendingMatrimonyProfiles',
  data() {
    return {
      loading: false,
      profiles: [],
      headers: [
        { text: 'Name', value: 'name' },
        { text: 'Email', value: 'email' },
        { text: 'Created At', value: 'created_at' },
        { text: 'Actions', value: 'actions', sortable: false },
      ],
    };
  },
  methods: {
    async fetchPendingProfiles() {
      this.loading = true;
      try {
        const response = await axios.get('/api/matrimony/profiles/pending');
        this.profiles = response.data.data;
      } catch (error) {
        console.error('Error fetching pending profiles:', error);
      } finally {
        this.loading = false;
      }
    },
    async approveProfile(id) {
      try {
        await axios.put(`/api/matrimony/profiles/${id}/approve`);
        this.fetchPendingProfiles();
      } catch (error) {
        console.error('Error approving profile:', error);
      }
    },
    async rejectProfile(id) {
      // Note: The backend does not have a reject endpoint. 
      // For now, this will just delete the profile.
      try {
        await axios.delete(`/api/matrimony/profiles/${id}`);
        this.fetchPendingProfiles();
      } catch (error) {
        console.error('Error rejecting profile:', error);
      }
    },
  },
  created() {
    this.fetchPendingProfiles();
  },
};
</script>
