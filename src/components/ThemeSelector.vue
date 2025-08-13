<template>
  <div class="fixed top-4 right-4 z-[9999]">
    <!-- Floating Button -->
    <button
      @click="isOpen = !isOpen"
      :class="[
        'w-12 h-12 rounded-full shadow-lg border border-gray-200 flex items-center justify-center transition-all duration-300 transform hover:scale-105',
        isOpen ? 'bg-blue-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
      ]"
    >
      <svg 
        class="w-5 h-5"
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
      </svg>
    </button>
    
    <!-- Expandable Panel -->
    <Transition name="panel">
      <div 
        v-if="isOpen"
        class="absolute top-16 right-0 bg-white rounded-xl shadow-xl border border-gray-200 p-4 min-w-[200px] animate-fade-in"
      >
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-sm font-semibold text-gray-700">Tema</h3>
          <button
            @click="isOpen = false"
            class="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div class="space-y-2">
          <button
            v-for="brandKey in availableBrands"
            :key="brandKey"
            @click="selectBrand(brandKey)"
            :class="[
              'w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center space-x-3',
              currentBrand.name === getBrandConfig(brandKey).name
                ? 'bg-blue-100 text-blue-700 font-medium shadow-sm'
                : 'hover:bg-gray-100 text-gray-600'
            ]"
          >
            <div 
              :class="[
                'w-3 h-3 rounded-full',
                getBrandColorPreview(brandKey)
              ]"
            ></div>
            <span>{{ getBrandConfig(brandKey).name }}</span>
            <svg 
              v-if="currentBrand.name === getBrandConfig(brandKey).name"
              class="w-4 h-4 text-blue-500 ml-auto" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </button>
        </div>
        
        <div class="mt-4 pt-3 border-t border-gray-200">
          <p class="text-xs text-gray-500 font-mono">
            ?theme={{ currentBrandKey }}
          </p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTheme } from '../composables/useTheme'

const { currentBrand, setBrand, availableBrands } = useTheme()

const isOpen = ref(false)

// Para acessar as configurações de marca
const brandConfigs = {
  default: { name: 'BRAND' },
  corporate: { name: 'CORPORATE' },
  green: { name: 'ECO' }
}

const getBrandConfig = (key: string) => brandConfigs[key as keyof typeof brandConfigs] || brandConfigs.default

const getBrandColorPreview = (key: string) => {
  const colorMap = {
    default: 'bg-purple-500',
    corporate: 'bg-blue-500', 
    green: 'bg-green-500'
  }
  return colorMap[key as keyof typeof colorMap] || 'bg-gray-500'
}

const selectBrand = (brandKey: string) => {
  setBrand(brandKey)
  isOpen.value = false
}

// Reativo para mostrar a chave atual
const currentBrandKey = computed(() => {
  return Object.keys(brandConfigs).find(key => 
    getBrandConfig(key).name === currentBrand.value.name
  ) || 'default'
})
</script>

<style scoped>
.panel-enter-active,
.panel-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: top right;
}

.panel-enter-from {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
}

.panel-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
}
</style>