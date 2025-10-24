<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Prayer Management</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <v-data-table
          :headers="headers"
          :items="prayers"
          :loading="loading"
          class="elevation-1"
        >
          <template v-slot:item.actions="{ item }">
            <v-btn small class="mr-2" @click="approvePrayer(item)" v-if="item.status === 'pending'">Approve</v-btn>
            <v-btn small class="mr-2" @click="rejectPrayer(item)" v-if="item.status === 'pending'">Reject</v-btn>
            <v-btn small class="mr-2" @click="pinPrayer(item)" v-if="item.status === 'approved' && !item.is_pinned">Pin</v-btn>
            <v-btn small @click="unpinPrayer(item)" v-if="item.status === 'approved' && item.is_pinned">Unpin</v-btn>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv40my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const prayers = ref([]);
const loading = ref(true);

const headers = [
  { title: 'Prayer', key: 'content' },
  { title: 'Status', key: 'status' },
  { title: 'Pinned', key: 'is_pinned' },
  { title: 'Actions', key: 'actions', sortable: false },
];

const fetchPrayers = async () => {
  loading.value = true;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/prayers', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      prayers.value = response.data.data;
    }
  } catch (error) {
    console.error('Error fetching prayers:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchPrayers();
});

const approvePrayer = async (item) => {
  await updatePrayerStatus(item, 'approved');
};

const rejectPrayer = async (item) => {
  await updatePrayerStatus(item, 'rejected');
};

const updatePrayerStatus = async (item, status) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios.put(`/api/prayers/${item.id}`, { status }, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      item.status = status;
    } catch (error) {
      console.error(`Error updating prayer status to ${status}:`, error);
    }
  }
};

const pinPrayer = async (item) => {
  await updatePinStatus(item, true);
};

const unpinPrayer = async (item) => {
  await updatePinStatus(item, false);
};

const updatePinStatus = async (item, is_pinned) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios.put(`/api/prayers/${item.id}`, { is_pinned }, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      item.is_pinned = is_pinned;
    } catch (error) {
      console.error(`Error updating pin status to ${is_pinned}:`, error);
    }
  }
};
</script>