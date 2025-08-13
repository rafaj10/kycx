<template>
  <div class="bg-white rounded-3xl p-8 animate-fade-in">
    <!-- Header -->
    <div class="text-center mb-8">
      <!-- Document Back Illustration -->
      <div class="relative mx-auto w-48 h-48 mb-6">
        <!-- Document Back Animation -->
        <dotlottie-player
          :src="getLottieSource()"
          autoplay
          loop
          background="transparent"
          speed="1"
          mode="normal"
          style="width: 192px; height: 192px; transform: rotateY(180deg);"
        ></dotlottie-player>
      </div>
      
      <h1 class="text-xl font-bold text-brand-gray-900 mb-2">
        Envie o verso do documento
      </h1>
      <p class="text-brand-gray-600 text-sm leading-relaxed mb-6">
        Precisamos das informações do verso para completar a verificação
      </p>
    </div>
    
    <!-- Instructions Card -->
    <div class="mb-8 space-y-3">
      <div class="bg-brand-gray-50 rounded-2xl p-4 animate-fade-in" style="animation-delay: 0.2s;">
        <div class="flex items-start space-x-4">
          <div class="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5" :style="{ backgroundColor: 'var(--brand-accent)' }">
            <span class="text-white text-xs font-bold">1</span>
          </div>
          <div>
            <p class="text-brand-gray-700 text-sm font-medium">Vire o documento</p>
            <p class="text-brand-gray-600 text-xs mt-1">Posicione o verso do documento de frente para a câmera</p>
          </div>
        </div>
      </div>
      
      <div class="bg-brand-gray-50 rounded-2xl p-4 animate-fade-in" style="animation-delay: 0.4s;">
        <div class="flex items-start space-x-4">
          <div class="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5" :style="{ backgroundColor: 'var(--brand-accent)' }">
            <span class="text-white text-xs font-bold">2</span>
          </div>
          <div>
            <p class="text-brand-gray-700 text-sm font-medium">Tire uma foto nítida</p>
            <p class="text-brand-gray-600 text-xs mt-1">Certifique-se de que todas as informações estão visíveis</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Action Button -->
    <button 
      @click="$emit('next')"
      class="btn-primary mb-8"
    >
      Tirar Foto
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
  const asset = getLottieAsset('kyc-back')
  return asset?.blob || '/KYC-Back.json'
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