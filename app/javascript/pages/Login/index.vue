<template>
    <v-container class="fill-height">
      <v-row justify="center">
        <v-col cols="12" md="4">
  
          <v-card>
  
            <v-card-title>
              Login
            </v-card-title>
  
            <v-card-text>
  
              <v-text-field
                label="Email"
                v-model="form.email"
              />
  
              <v-text-field
                label="Password"
                type="password"
                v-model="form.password"
              />
  
            </v-card-text>
  
            <v-card-actions>
  
              <v-btn
                color="primary"
                block
                @click="login"
              >
                Login
              </v-btn>
  
            </v-card-actions>
  
          </v-card>
  
        </v-col>
      </v-row>
    </v-container>
  </template>

<script setup>

import { reactive } from "vue";
import { useAuthStore } from "../../stores/authStore";

const authStore = useAuthStore();

const form = reactive({
    email: "",
    password: ""
});

async function login() {
    await authStore.login(form);
}

</script>