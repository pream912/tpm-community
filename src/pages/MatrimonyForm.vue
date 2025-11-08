<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Matrimony Profile</h1>
        <v-form ref="form" v-model="valid">
          <v-text-field v-model="profile.name" label="Name" :rules="[rules.required]"></v-text-field>
          <v-select v-model="profile.gender" :items="['Male', 'Female']" label="Gender" :rules="[rules.required]"></v-select>
          <v-text-field v-model="profile.date_of_birth" label="Date of Birth" type="date" :rules="[rules.required]"></v-text-field>
          <v-select v-model="profile.marital_status" :items="['Single', 'Divorced', 'Widowed']" label="Marital Status" :rules="[rules.required]"></v-select>
          <v-text-field v-model="profile.email" label="Email" :rules="[rules.required, rules.email]"></v-text-field>
          <v-select v-model="profile.physical_status" :items="['Normal', 'Physically Challenged']" label="Physical Status" :rules="[rules.required]"></v-select>
          <v-text-field v-model="profile.height" label="Height (in cm)" type="number" :rules="[rules.required]"></v-text-field>
          <v-text-field v-model="profile.weight" label="Weight (in kg)" type="number" :rules="[rules.required]"></v-text-field>
          <v-text-field v-model="profile.education" label="Education"></v-text-field>
          <v-text-field v-model="profile.occupation" label="Occupation"></v-text-field>
          <v-text-field v-model="profile.employed_in" label="Employed In"></v-text-field>
          <v-text-field v-model="profile.income" label="Income" type="number"></v-text-field>
          <v-text-field v-model="profile.mother_language" label="Mother Language"></v-text-field>
          <v-textarea v-model="profile.preferences" label="Preferences"></v-textarea>
          <v-text-field v-model="profile.father_name" label="Father's Name"></v-text-field>
          <v-text-field v-model="profile.father_occupation" label="Father's Occupation"></v-text-field>
          <v-text-field v-model="profile.mother_name" label="Mother's Name"></v-text-field>
          <v-text-field v-model="profile.mother_occupation" label="Mother's Occupation"></v-text-field>
          <v-text-field v-model="profile.brothers" label="Number of Brothers" type="number"></v-text-field>
          <v-text-field v-model="profile.sisters" label="Number of Sisters" type="number"></v-text-field>
          <v-text-field v-model="profile.married_brothers" label="Number of Married Brothers" type="number"></v-text-field>
          <v-text-field v-model="profile.married_sisters" label="Number of Married Sisters" type="number"></v-text-field>
          <v-text-field v-model="profile.living_country" label="Living Country"></v-text-field>
          <v-text-field v-model="profile.living_state" label="Living State"></v-text-field>
          <v-text-field v-model="profile.living_district" label="Living District"></v-text-field>
          <v-text-field v-model="profile.native" label="Native Place"></v-text-field>
          <v-text-field v-model="profile.center" label="Center"></v-text-field>
          <v-text-field v-model="profile.local" label="Local"></v-text-field>
          <v-text-field v-model="profile.years_in_fellowship" label="Years in Fellowship" type="number"></v-text-field>
          <v-text-field v-model="profile.caste" label="Caste"></v-text-field>
          <v-text-field v-model="profile.caste_preference" label="Caste Preference"></v-text-field>
          <v-text-field v-model="profile.mobile_number" label="Mobile Number" :rules="[rules.required]"></v-text-field>
          
          <v-file-input v-model="photograph" label="Photograph" accept="image/*" @change="onPhotographChange"></v-file-input>
          <v-file-input v-model="certificate" label="Baptised Certificate" accept="image/*,application/pdf" @change="onCertificateChange"></v-file-input>

          <v-btn :disabled="!valid" @click="submit">Submit</v-btn>
          <v-btn color="red" @click="delist">Delist</v-btn>
        </v-form>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from 'axios';

export default {
  name: 'MatrimonyForm',
  data() {
    return {
      valid: false,
      profile: {
        name: '',
        gender: null,
        date_of_birth: null,
        marital_status: null,
        email: '',
        physical_status: null,
        height: null,
        weight: null,
        education: '',
        occupation: '',
        employed_in: '',
        income: null,
        mother_language: '',
        preferences: '',
        father_name: '',
        father_occupation: '',
        mother_name: '',
        mother_occupation: '',
        brothers: null,
        sisters: null,
        married_brothers: null,
        married_sisters: null,
        living_country: '',
        living_state: '',
        living_district: '',
        native: '',
        center: '',
        local: '',
        years_in_fellowship: null,
        caste: '',
        caste_preference: '',
        mobile_number: '',
        photograph_url: '',
        baptised_certificate_url: ''
      },
      photograph: null,
      certificate: null,
      rules: {
        required: value => !!value || 'Required.',
        email: value => {
          const pattern = /^(([^<>()[\\\]\\.,;:\s@\"]+(\.[^<>()[\\\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
          return pattern.test(value) || 'Invalid e-mail.';
        }
      }
    };
  },
  methods: {
    async submit() {
      console.log('Submitting profile:', this.profile);
      if (this.$refs.form.validate()) {
        try {
          await axios.post('/api/matrimony/profiles', this.profile);
          this.$router.push('/matrimony');
        } catch (error) {
          console.error(error);
        }
      }
    },
    async onPhotographChange() {
      console.log('Photograph file:', this.photograph);
      if (this.photograph) {
        try {
          const formData = new FormData();
          formData.append('photograph', this.photograph);
          const response = await axios.post('/api/matrimony/profiles/upload/photograph', formData);
          console.log('Server response:', response.data);
          this.profile.photograph_url = response.data.data.url;
        } catch (error) {
          console.error(error);
        }
      }
    },
    async onCertificateChange() {
      console.log('Certificate file:', this.certificate);
      if (this.certificate) {
        try {
          const formData = new FormData();
          formData.append('certificate', this.certificate);
          const response = await axios.post('/api/matrimony/profiles/upload/certificate', formData);
          console.log('Server response:', response.data);
          this.profile.baptised_certificate_url = response.data.data.url;
        } catch (error) {
          console.error(error);
        }
      }
    },
    async fetchMyProfile() {
      try {
        const response = await axios.get('/api/matrimony/profiles/my-profile');
        if (response.data.data) {
          this.profile = response.data.data;
        }
      } catch (error) {
        console.error('Error fetching my profile:', error);
      }
    },
    async delist() {
      try {
        await axios.put(`/api/matrimony/profiles/${this.profile.id}/delist`);
        this.$router.push('/matrimony');
      } catch (error) {
        console.error('Error delisting profile:', error);
      }
    }
  },
  created() {
    this.fetchMyProfile();
  }
};
</script>
