import { computed, ref } from 'vue'

export type Provider = 'email' | 'google'

export interface User {
  email: string
  provider: Provider
}

export interface AuthResult {
  ok: boolean
  error?: string
}

interface StoredAccount {
  email: string
  password: string
}

const USERS_KEY = 'vs2026.users'
const SESSION_KEY = 'vs2026.session'

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function loadUsers(): StoredAccount[] {
  return readJson<StoredAccount[]>(USERS_KEY, [])
}

function saveUsers(users: StoredAccount[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function persistSession(user: User | null): void {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  else localStorage.removeItem(SESSION_KEY)
}

const currentUser = ref<User | null>(readJson<User | null>(SESSION_KEY, null))

function setUser(user: User): void {
  currentUser.value = user
  persistSession(user)
}

export function useAuth() {
  const isAuthenticated = computed(() => currentUser.value !== null)

  function signUp(email: string, password: string): AuthResult {
    const users = loadUsers()
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    )
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' }
    }
    users.push({ email, password })
    saveUsers(users)
    setUser({ email, provider: 'email' })
    return { ok: true }
  }

  function signIn(email: string, password: string): AuthResult {
    const match = loadUsers().find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    )
    if (!match || match.password !== password) {
      return { ok: false, error: 'Invalid email or password.' }
    }
    setUser({ email: match.email, provider: 'email' })
    return { ok: true }
  }

  function signInWithGoogle(): AuthResult {
    setUser({ email: 'demo.user@gmail.com', provider: 'google' })
    return { ok: true }
  }

  function signOut(): void {
    currentUser.value = null
    persistSession(null)
  }

  return {
    currentUser,
    isAuthenticated,
    signUp,
    signIn,
    signInWithGoogle,
    signOut,
  }
}
