<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title>Profile</v-card-title>
          <v-card-text>
            <p><strong>Name:</strong> {{ user.name }}</p>
            <p><strong>Email:</strong> {{ user.email }}</p>
            <p><strong>Subscription:</strong> {{ user.subscription }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title>Subscription</v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" md="6">
                <v-card class="pa-4" outlined>
                  <v-card-title>Basic</v-card-title>
                  <v-card-text>
                    <ul>
                      <li>Feature 1</li>
                      <li>Feature 2</li>
                    </ul>
                  </v-card-text>
                  <v-card-actions>
                    <v-btn block>Subscribe</v-btn>
                  </v-card-actions>
                </v-card>
              </v-col>
              <v-col cols="12" md="6">
                <v-card class="pa-4" outlined>
                  <v-card-title>Premium</v-card-title>
                  <v-card-text>
                    <ul>
                      <li>Feature 1</li>
                      <li>Feature 2</li>
                      <li>Feature 3</li>
                    </ul>
                  </v-card-text>
                  <v-card-actions>
                    <v-btn block color="primary">Subscribe</v-btn>
                  </v-card-actions>
                </v-card>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { user } from '@/data/user.js'
</script>
