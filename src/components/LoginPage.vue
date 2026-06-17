<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuth } from '../composables/useAuth'

type Mode = 'signin' | 'signup'

const { signIn, signUp, signInWithGoogle } = useAuth()

const mode = ref<Mode>('signin')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')

const isSignUp = computed(() => mode.value === 'signup')

const emailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value))
const passwordsMatch = computed(
  () => !isSignUp.value || password.value === confirmPassword.value,
)

function toggleMode() {
  mode.value = isSignUp.value ? 'signin' : 'signup'
  error.value = ''
  password.value = ''
  confirmPassword.value = ''
}

function handleEmailSubmit() {
  error.value = ''
  if (!emailValid.value || password.value.length < 6) {
    error.value = 'Please enter a valid email and a password of at least 6 characters.'
    return
  }
  if (!passwordsMatch.value) {
    error.value = 'Passwords do not match.'
    return
  }
  const result = isSignUp.value
    ? signUp(email.value, password.value)
    : signIn(email.value, password.value)
  if (!result.ok) {
    error.value = result.error ?? 'Something went wrong. Please try again.'
  }
}

function handleGoogle() {
  error.value = ''
  signInWithGoogle()
}
</script>

<template>
  <main class="page">
    <section class="card" aria-labelledby="title">
      <header class="head">
        <div class="logo" aria-hidden="true">▢</div>
        <h1 id="title">{{ isSignUp ? 'Create your account' : 'Welcome back' }}</h1>
        <p class="subtitle">
          {{ isSignUp ? 'Sign up to get started' : 'Sign in to continue to your account' }}
        </p>
      </header>

      <button class="btn google" type="button" @click="handleGoogle">
        <svg class="g-icon" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
        </svg>
        <span>{{ isSignUp ? 'Sign up with Google' : 'Continue with Google' }}</span>
      </button>

      <div class="divider"><span>or</span></div>

      <form class="form" @submit.prevent="handleEmailSubmit">
        <label class="field">
          <span class="label">Email</span>
          <input
            v-model.trim="email"
            type="email"
            inputmode="email"
            autocomplete="email"
            placeholder="you@example.com"
            required
          />
        </label>

        <label class="field">
          <span class="label">Password</span>
          <input
            v-model="password"
            type="password"
            :autocomplete="isSignUp ? 'new-password' : 'current-password'"
            placeholder="••••••••"
            required
          />
        </label>

        <label v-if="isSignUp" class="field">
          <span class="label">Confirm password</span>
          <input
            v-model="confirmPassword"
            type="password"
            autocomplete="new-password"
            placeholder="••••••••"
            required
          />
        </label>

        <button class="btn primary" type="submit">
          {{ isSignUp ? 'Create account' : 'Sign in' }}
        </button>
      </form>

      <p v-if="error" class="error" role="alert">{{ error }}</p>

      <p class="foot">
        <template v-if="isSignUp">
          Already have an account?
          <a href="#" @click.prevent="toggleMode">Sign in</a>
        </template>
        <template v-else>
          Don't have an account?
          <a href="#" @click.prevent="toggleMode">Sign up</a>
        </template>
      </p>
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
}

.head {
  text-align: center;
  margin-bottom: 24px;
}

.logo {
  width: 48px;
  height: 48px;
  margin: 0 auto 14px;
  display: grid;
  place-items: center;
  font-size: 22px;
  color: #fff;
  border-radius: 14px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
}

h1 {
  font-size: 22px;
  margin: 0 0 6px;
  color: #0f172a;
}

.subtitle {
  margin: 0;
  font-size: 14px;
  color: #64748b;
}

.btn {
  width: 100%;
  height: 46px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: transform 0.05s ease, background 0.2s ease, border-color 0.2s ease;
}

.btn:active {
  transform: translateY(1px);
}

.google {
  background: #fff;
  border: 1px solid #d8dce3;
  color: #1f2937;
}

.google:hover {
  border-color: #b9bfca;
  background: #fafbfc;
}

.g-icon {
  width: 18px;
  height: 18px;
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  color: #94a3b8;
  font-size: 13px;
  margin: 18px 0;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #e8ebf0;
}

.divider span {
  padding: 0 12px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.label {
  font-size: 13px;
  font-weight: 500;
  color: #334155;
}

input {
  height: 44px;
  padding: 0 14px;
  font-size: 15px;
  border: 1px solid #d8dce3;
  border-radius: 12px;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

input:focus {
  border-color: #8b5cf6;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.15);
}

.primary {
  margin-top: 4px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border: none;
  color: #fff;
}

.primary:hover {
  background: linear-gradient(135deg, #5457e6, #7c44f0);
}

.error {
  margin: 16px 0 0;
  padding: 10px 12px;
  font-size: 13px;
  color: #b91c1c;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 10px;
  text-align: center;
}

.foot {
  margin: 20px 0 0;
  text-align: center;
  font-size: 13px;
  color: #64748b;
}

.foot a {
  color: #6366f1;
  font-weight: 600;
  text-decoration: none;
}

.foot a:hover {
  text-decoration: underline;
}
</style>
