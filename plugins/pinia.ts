import { createPinia } from 'pinia'

export default defineNuxtPlugin((nuxtApp) => {
  const pinia = createPinia()
  
  // Install Pinia
  nuxtApp.vueApp.use(pinia)
  
  // Return Pinia instance
  return {
    provide: {
      pinia
    }
  }
})
