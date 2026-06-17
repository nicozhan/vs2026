<script setup lang="ts">
import { computed } from 'vue'
import { useAuth } from '../composables/useAuth'

const { currentUser, signOut } = useAuth()

const initial = computed(() =>
  (currentUser.value?.email ?? '?').charAt(0).toUpperCase(),
)

const providerLabel = computed(() =>
  currentUser.value?.provider === 'google' ? 'Google account' : 'Email account',
)
</script>

<template>
  <main class="page">
    <section class="card" aria-labelledby="dash-title">
      <div class="check" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28">
          <path
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M20 6 9 17l-5-5"
          />
        </svg>
      </div>

      <h1 id="dash-title">You're signed in</h1>
      <p class="subtitle">Welcome back — your session is active.</p>

      <div class="profile">
        <div class="avatar" aria-hidden="true">{{ initial }}</div>
        <div class="info">
          <span class="email">{{ currentUser?.email }}</span>
          <span class="provider">{{ providerLabel }}</span>
        </div>
      </div>

      <button class="btn primary" type="button" @click="signOut">Sign out</button>
    </section>
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  background: radial-gradient(1200px 600px at 50% -10%, #eef2ff, #f8fafc 60%);
}

.card {
  width: 100%;
  max-width: 380px;
  background: #fff;
  border: 1px solid #eef0f4;
  border-radius: 18px;
  padding: 32px 28px;
  box-shadow: 0 12px 40px rgba(17, 24, 39, 0.08);
  text-align: center;
}

.check {
  width: 56px;
  height: 56px;
  margin: 0 auto 18px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: linear-gradient(135deg, #22c55e, #16a34a);
}

h1 {
  font-size: 22px;
  margin: 0 0 6px;
  color: #0f172a;
}

.subtitle {
  margin: 0 0 22px;
  font-size: 14px;
  color: #64748b;
}

.profile {
  display: flex;
  align-items: center;
  gap: 12px;
  text-align: left;
  padding: 14px;
  border: 1px solid #eef0f4;
  border-radius: 14px;
  background: #fafbfc;
  margin-bottom: 22px;
}

.avatar {
  width: 44px;
  height: 44px;
  flex: none;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  font-weight: 700;
  font-size: 18px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
}

.info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.email {
  font-weight: 600;
  color: #0f172a;
  overflow: hidden;
  text-overflow: ellipsis;
}

.provider {
  font-size: 13px;
  color: #64748b;
}

.btn {
  width: 100%;
  height: 46px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: transform 0.05s ease, background 0.2s ease;
}

.btn:active {
  transform: translateY(1px);
}

.primary {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
}

.primary:hover {
  background: linear-gradient(135deg, #5457e6, #7c44f0);
}
</style>
