<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-gray-800 mb-4">Counter Store</h2>
    
    <div class="text-center space-y-4">
      <div class="text-4xl font-bold text-blue-600">
        {{ counterStore.count }}
      </div>
      
      <div class="text-sm text-gray-600 space-y-1">
        <p>Double: {{ counterStore.doubleCount }}</p>
        <p>Is Even: {{ counterStore.isEven ? 'Yes' : 'No' }}</p>
        <p>History Length: {{ counterStore.historyLength }}</p>
        <p v-if="counterStore.lastAction">Last Action: {{ counterStore.lastAction }}</p>
      </div>
      
      <div class="grid grid-cols-2 gap-2">
        <button 
          @click="counterStore.increment()"
          class="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
        >
          +1
        </button>
        <button 
          @click="counterStore.decrement()"
          class="bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
        >
          -1
        </button>
        <button 
          @click="counterStore.incrementBy(5)"
          class="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
        >
          +5
        </button>
        <button 
          @click="counterStore.reset()"
          class="bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700"
        >
          Reset
        </button>
      </div>
      
      <div class="flex gap-2">
        <button 
          @click="counterStore.undo()"
          :disabled="counterStore.historyLength <= 1"
          class="flex-1 bg-yellow-600 text-white py-2 px-4 rounded-md hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Undo
        </button>
        <button 
          @click="counterStore.clearHistory()"
          class="flex-1 bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700"
        >
          Clear History
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCounterStore } from '~/stores/counter'

// Initialize counter store
const counterStore = useCounterStore()
</script>
