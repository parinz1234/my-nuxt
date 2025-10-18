<template>
  <div class="mt-8 bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-gray-800 mb-4">Store States (Debug)</h2>
    
    <div class="grid md:grid-cols-2 gap-6">
      <div>
        <h3 class="text-lg font-medium text-gray-700 mb-2">User Store State:</h3>
        <pre class="bg-gray-100 p-3 rounded text-sm overflow-auto">{{ JSON.stringify(userStore.$state, null, 2) }}</pre>
      </div>
      
      <div>
        <h3 class="text-lg font-medium text-gray-700 mb-2">Counter Store State:</h3>
        <pre class="bg-gray-100 p-3 rounded text-sm overflow-auto">{{ JSON.stringify(counterStore.$state, null, 2) }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '~/stores/user'
import { useCounterStore } from '~/stores/counter'

// Initialize stores
const userStore = useUserStore()
const counterStore = useCounterStore()
</script>
