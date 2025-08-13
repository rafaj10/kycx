<template>
  <div class="bg-white rounded-3xl p-8 animate-fade-in">
    <!-- Header -->
    <div class="text-center mb-8">
      <h1 class="text-xl font-bold text-brand-gray-900 mb-2">
        Câmera
      </h1>
      <p class="text-brand-gray-600 text-sm leading-relaxed">
        Posicione o documento dentro do quadro
      </p>
    </div>
    
    <!-- Camera View -->
    <div class="mb-8">
      <div class="relative bg-black rounded-2xl h-64 overflow-hidden">
        <!-- Camera Stream -->
        <video 
          ref="videoElement"
          class="w-full h-full object-cover"
          autoplay
          muted
          playsinline
        ></video>
        
        <!-- Document Frame Overlay -->
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="w-40 h-56 border-2 border-white rounded-lg relative">
            <!-- Corner indicators -->
            <div class="absolute -top-1 -left-1 w-4 h-4 border-l-4 border-t-4 border-white rounded-tl"></div>
            <div class="absolute -top-1 -right-1 w-4 h-4 border-r-4 border-t-4 border-white rounded-tr"></div>
            <div class="absolute -bottom-1 -left-1 w-4 h-4 border-l-4 border-b-4 border-white rounded-bl"></div>
            <div class="absolute -bottom-1 -right-1 w-4 h-4 border-r-4 border-b-4 border-white rounded-br"></div>
          </div>
        </div>
        
        <!-- Instructions overlay -->
        <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div class="bg-black/70 backdrop-blur-sm rounded-full px-4 py-2">
            <p class="text-white text-sm font-medium">Posicione o documento no quadro</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Action Button -->
    <button 
      @click="$emit('next')"
      class="btn-primary mb-8"
    >
      Avançar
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
import { ref, onMounted, onUnmounted } from 'vue'

defineEmits<{
  next: []
  back: []
}>()

const videoElement = ref<HTMLVideoElement>()
let stream: MediaStream | null = null

const startCamera = async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: 'environment', // Use back camera on mobile
        width: { ideal: 720 },
        height: { ideal: 1280 }
      }
    })
    
    if (videoElement.value) {
      videoElement.value.srcObject = stream
    }
  } catch (error) {
    console.error('Error accessing camera:', error)
    // Fallback: show placeholder if camera fails
  }
}

const stopCamera = () => {
  if (stream) {
    stream.getTracks().forEach(track => track.stop())
    stream = null
  }
}

onMounted(() => {
  startCamera()
})

onUnmounted(() => {
  stopCamera()
})
</script>