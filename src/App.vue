<script setup lang="ts">
import LoginPage from './components/LoginPage.vue'
import DashboardView from './components/DashboardView.vue'
import { useAuth } from './composables/useAuth'

const { isAuthenticated } = useAuth()
</script>

<template>
  <DashboardView v-if="isAuthenticated" />
  <LoginPage v-else />
</template>
