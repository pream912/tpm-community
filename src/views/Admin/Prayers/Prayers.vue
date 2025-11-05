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
            <v-btn icon small class="mr-2" @click="approvePrayer(item)" v-if="item.status === 'pending'">
              <v-icon color="green">mdi-check</v-icon>
            </v-btn>
            <v-btn icon small class="mr-2" @click="rejectPrayer(item)" v-if="item.status === 'pending'">
              <v-icon color="red">mdi-close</v-icon>
            </v-btn>
            <v-btn icon small class="mr-2" @click="pinPrayer(item)" v-if="item.status === 'approved' && !item.is_pinned">
              <v-icon color="blue">mdi-pin</v-icon>
            </v-btn>
            <v-btn icon small class="mr-2" @click="unpinPrayer(item)" v-if="item.status === 'approved' && item.is_pinned">
              <v-icon>mdi-pin-off</v-icon>
            </v-btn>
            <v-btn icon small class="mr-2" @click="completePrayer(item)" v-if="item.status === 'approved'">
              <v-icon color="blue">mdi-check-all</v-icon>
            </v-btn>
            <v-btn icon small @click="openDeleteDialog(item)">
              <v-icon color="red">mdi-delete</v-icon>
            </v-btn>
          </template>
        </v-data-table>
      </v-col>
    </v-row>

    <v-dialog v-model="deleteDialog" max-width="500px">
      <v-card>
        <v-card-title class="text-h5">Are you sure you want to delete this prayer?</v-card-title>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="closeDeleteDialog">Cancel</v-btn>
          <v-btn color="blue darken-1" text @click="confirmDelete">OK</v-btn>
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://tlcqdkrptffbaqwukrks.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsY3Fka3JwdGZmYmFxd3VrcmtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MDcwMDksImV4cCI6MjA3NjM4MzAwOX0.mUv4g0my0vGCmwNnOuRpZ7nHOeAG3yj4cl_zgO7yUu1o";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const prayers = ref([]);
const loading = ref(true);
const deleteDialog = ref(false);
const prayerToDelete = ref(null);

const headers = [
  { title: 'Prayer Code', key: 'prayer_code' },
  { title: 'Title', key: 'title' },
  { title: 'Description', key: 'description' },
  { title: 'Requested By', key: 'requested_by_name' },
  { title: 'Acknowledgements', key: 'acknowledgement_count' },
  { title: 'Status', key: 'status' },
  { title: 'Pinned', key: 'is_pinned' },
  { title: 'Actions', key: 'actions', sortable: false },
];

const fetchPrayers = async () => {
  loading.value = true;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const response = await axios.get('/api/prayers/all', {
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
  await updatePrayer(`/api/prayers/${item.id}/approve`, 'PUT', `Error approving prayer:`);
};

const rejectPrayer = async (item) => {
  await updatePrayer(`/api/prayers/${item.id}/reject`, 'DELETE', `Error rejecting prayer:`);
};

const pinPrayer = async (item) => {
  await updatePrayer(`/api/prayers/${item.id}/pin`, 'PUT', `Error pinning prayer:`);
};

const unpinPrayer = async (item) => {
  await updatePrayer(`/api/prayers/${item.id}/unpin`, 'PUT', `Error unpinning prayer:`);
};

const completePrayer = async (item) => {
  await updatePrayer(`/api/prayers/${item.id}/complete`, 'PUT', `Error marking prayer as completed:`);
};

const openDeleteDialog = (item) => {
  prayerToDelete.value = item;
  deleteDialog.value = true;
};

const closeDeleteDialog = () => {
  prayerToDelete.value = null;
  deleteDialog.value = false;
};

const confirmDelete = async () => {
  if (prayerToDelete.value) {
    await updatePrayer(`/api/prayers/${prayerToDelete.value.id}`, 'DELETE', `Error deleting prayer:`);
    closeDeleteDialog();
  }
};

const updatePrayer = async (url, method, errorMessage) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    try {
      await axios({
        method,
        url,
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });
      fetchPrayers(); // Refresh the list
    } catch (error) {
      console.error(errorMessage, error);
    }
  }
};
</script>