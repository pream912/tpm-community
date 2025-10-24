<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Matrimony Management</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <v-card>
          <v-card-title>
            <v-text-field
              v-model="search"
              append-icon="mdi-magnify"
              label="Search"
              single-line
              hide-details
            ></v-text-field>
          </v-card-title>
          <v-data-table
            :headers="headers"
            :items="filteredProfiles"
            :loading="loading"
            class="elevation-1"
          >
            <template v-slot:item.actions="{ item }">
              <v-btn small class="mr-2" @click="approveProfile(item)" v-if="item.status === 'pending'">Approve</v-btn>
              <v-btn small class="mr-2" @click="rejectProfile(item)" v-if="item.status === 'pending'">Reject</v-btn>
              <v-btn small @click="delistProfile(item)" v-if="item.status === 'approved'">Delist</v-btn>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const profiles = ref([]);
const loading = ref(true);
const search = ref('');

const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Status', key: 'status' },
  { title: 'Actions', key: 'actions', sortable: false },
];

const filteredProfiles = computed(() => {
  return profiles.value.filter(profile => {
    return (
      profile.name.toLowerCase().includes(search.value.toLowerCase()) &&
      profile.status === 'approved'
    );
  });
});

const fetchProfiles = async () => {
  loading.value = true;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/matrimony', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      profiles.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching matrimony profiles:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchProfiles();
});

const approveProfile = async (item) => {
  await updateProfileStatus(item, 'approved');
};

const rejectProfile = async (item) => {
  await updateProfileStatus(item, 'rejected');
};

const delistProfile = async (item) => {
  await updateProfileStatus(item, 'delisted');
};

const updateProfileStatus = async (item, status) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios.put(`/api/matrimony/${item.id}`, { status }, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      item.status = status;
    } catch (error) {
      console.error(`Error updating profile status to ${status}:`, error);
    }
  }
};
</script>
