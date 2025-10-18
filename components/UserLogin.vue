<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-gray-800 mb-4">User Store</h2>
    
    <div v-if="!userStore.isAuthenticated" class="space-y-4">
      <div class="text-gray-600">
        <p>Status: <span class="font-medium text-red-600">Not Authenticated</span></p>
        <p>User: <span class="font-medium">{{ userStore.userName }}</span></p>
      </div>
      
      <div class="space-y-3">
        <button 
          @click="handleLogin"
          :disabled="userStore.isLoading"
          class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ userStore.isLoading ? 'Logging in...' : 'Login (Demo)' }}
        </button>
      </div>
    </div>

    <div v-else class="space-y-4">
      <div class="text-gray-600">
        <p>Status: <span class="font-medium text-green-600">Authenticated</span></p>
        <p>Name: <span class="font-medium">{{ userStore.userName }}</span></p>
        <p>Email: <span class="font-medium">{{ userStore.userEmail }}</span></p>
      </div>
      
      <button 
        @click="userStore.logout()"
        class="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '~/stores/user'

// Initialize user store
const userStore = useUserStore()

// Load user from localStorage on component mount
onMounted(() => {
  userStore.loadUserFromStorage()
})

// Demo login function
const handleLogin = async () => {
  const result = await userStore.login('demo@example.com', 'password')
  if (result.success) {
    console.log('Login successful:', result.user)
  } else {
    console.error('Login failed:', result.error)
  }
}
</script>
