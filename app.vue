<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-4xl mx-auto px-4">
      <header class="text-center mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">Nuxt.js + Pinia Demo</h1>
        <p class="text-gray-600">State Management Examples</p>
      </header>

      <div class="grid md:grid-cols-2 gap-8">
        <!-- User Store Demo -->
        <UserLogin />
        
        <!-- Counter Store Demo -->
        <Counter />
      </div>

      <!-- Store State Display -->
      <StoreDebug />
    </div>
  </div>
</template>

<script setup>
// No need to import stores here anymore - they're handled in individual components
</script>
