<template>
  <div class="bg-white rounded-3xl p-8 animate-fade-in">
    <!-- Header -->
    <div class="text-center mb-2">
      <!-- Selfie Illustration -->
      <div class="relative mx-auto w-40 h-40 mb-1">
        <!-- Phone mockup -->
        <div class="absolute inset-0 flex items-center justify-center">
          <dotlottie-player
            :src="getLottieSource()"
            autoplay
            loop
            background="transparent"
            speed="1"
            style="width: 160px; height: 160px;"
            mode="normal"
          ></dotlottie-player>
        </div>
        
        <!-- Hand illustration -->
        <div class="absolute bottom-0 right-0 w-24 h-24 opacity-20">
          <svg viewBox="0 0 56 56" class="w-full h-full text-brand-primary-600">
            <path d="M20 20c-2 0-4 2-4 6v4c0 2 2 4 4 4s4-2 4-4v-4c0-4-2-6-4-6z" stroke="currentColor" stroke-width="2" fill="none"/>
            <path d="M28 28c-4 0-8 4-8 12v8c0 4 4 8 8 8s8-4 8-8v-8c0-8-4-12-8-12z" stroke="currentColor" stroke-width="2" fill="none"/>
          </svg>
        </div>
      </div>
      
      <h1 class="text-xl font-bold text-brand-gray-900 mb-2">
        Tire uma selfie
      </h1>
      <p class="text-brand-gray-600 text-sm leading-relaxed mb-4">
        A imagem deve estar nítida e com seu rosto completamente dentro do quadro.
      </p>
    </div>
    
    <!-- Tips -->
    <div class="mb-6">
      <div class="bg-brand-gray-50 rounded-2xl p-4">
        <div class="space-y-3">
          <div class="flex items-center space-x-3">
            <div class="w-2 h-2 bg-brand-success-500 rounded-full"></div>
            <span class="text-sm text-gray-700">Escolha um ambiente bem iluminado</span>
          </div>
          <div class="flex items-center space-x-3">
            <div class="w-2 h-2 bg-brand-error-500 rounded-full"></div>
            <span class="text-sm text-gray-700">Não use chapéu ou óculos escuros</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Action Button -->
    <button 
      @click="$emit('next')"
      class="btn-primary mb-6"
    >
      Tirar Selfie
    </button>
    
    <!-- Footer -->
    <div class="text-center">
      <div class="flex items-center justify-center space-x-2">
        <div class="w-6 h-6 bg-brand-gray-900 rounded flex items-center justify-center">
          <span class="text-white text-xs font-bold">B</span>
        </div>
        <span class="text-sm font-semibold text-brand-gray-700">BRAND</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useLottiePreloader } from '../composables/useLottiePreloader'

defineEmits<{
  next: []
  back: []
}>()

const { getLottieAsset } = useLottiePreloader()

const getLottieSource = () => {
  const asset = getLottieAsset('facescan')
  return asset?.blob || '/facescan.lottie'
}

onMounted(() => {
  const player = document.querySelector('dotlottie-player') as any
  if (!player) return

  const tryPlay = () => {
    if (player?.play) {
      player.play()
    }
  }

  // Se o player já estiver pronto
  if (player?.isReady) {
    tryPlay()
  } else {
    player.addEventListener('ready', tryPlay, { once: true })
  }
})
</script>