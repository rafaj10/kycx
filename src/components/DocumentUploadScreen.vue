<template>
  <div class="bg-white rounded-3xl p-8 animate-fade-in min-h-[calc(100vh-5rem)] flex flex-col">
    <!-- Header - Aparece instantaneamente -->
    <div class="text-center mb-2 flex-1">
      <Transition name="title-fade">
        <h1 v-if="showTitle" class="text-xl font-bold text-brand-gray-900 mb-6">
          {{ currentTitle }}
        </h1>
      </Transition>
      
      <!-- Document Illustration -->
      <div class="relative mx-auto w-64 h-56 mb-1">
        <!-- Document Animation -->
        <dotlottie-player
          ref="lottiePlayer"
          :src="getLottieSource()"
          :autoplay="false"
          loop
          background="transparent"
          speed="1"
          mode="normal"
          style="width: 256px; height: 224px;"
        ></dotlottie-player>
      </div>
      
      <!-- Espaço reservado para manter layout -->
      <div class="mb-6 min-h-[20px]"></div>
    </div>
    
    <!-- Instruction Cards - Problema + Solução -->
    <Transition name="content-fade">
      <div v-if="showContent" class="mb-8 space-y-6">
        <!-- Instruction Cards -->
        <div class="space-y-3">
          <div
            v-for="card in cards" 
            :key="card.id"
            class="bg-brand-gray-50 rounded-2xl p-4"
          >
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5" :style="{ backgroundColor: 'var(--brand-accent)' }">
                <span class="text-white text-xs font-bold">{{ card.id }}</span>
              </div>
              <div>
                <p class="text-brand-gray-700 text-sm font-medium">{{ card.title }}</p>
                <p class="text-brand-gray-600 text-xs mt-1">{{ card.description }}</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Action Buttons -->
        <div class="space-y-3">
          <button 
            @click="$emit('next')"
            class="btn-primary"
          >
            {{ buttonText }}
          </button>
          
          <button 
            @click="restartTimeline"
            class="w-full text-brand-gray-500 hover:text-brand-accent text-sm font-medium py-2 transition-colors duration-200"
          >
            Repetir instruções
          </button>
        </div>
      </div>
    </Transition>
    
    <!-- Footer -->
    <div class="text-center mt-auto pt-6">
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
import { ref, onMounted } from 'vue'
import { useLottiePreloader } from '../composables/useLottiePreloader'

defineEmits<{
  next: []
  back: []
}>()

const { getLottieAsset, isAssetReady } = useLottiePreloader()

// Timeline Configuration
const timelineConfig = {
  title: {
    startTime: 0
  },
  animation: {
    startTime: 500
  },
  content: {
    startTime: 3500
  }
}

// Cards data
const cards = [
  {
    id: 1,
    title: "Vire o documento",
    description: "Posicione o verso do documento de frente para a câmera"
  },
  {
    id: 2,
    title: "Tire uma foto nítida",
    description: "Certifique-se de que todas as informações estão visíveis"
  }
]

// Reactive state
const showTitle = ref(false)
const showContent = ref(false)
const timelineStarted = ref(false)
const currentTitle = "Fotografe seu documento"
const buttonText = "Tirar Foto"

// Get Lottie source (preloaded or fallback)
const getLottieSource = () => {
  const asset = getLottieAsset('kyc-frente')
  return asset?.blob || '/KYC-Frente.json'
}

// Timeline functions
const restartTimeline = () => {
  // Reset all states
  showTitle.value = false
  showContent.value = false
  timelineStarted.value = false
  
  // Stop and reset animation
  const player = document.querySelector('dotlottie-player') as any
  if (player?.stop) {
    player.stop()
  }
  
  // Restart timeline after a brief delay
  setTimeout(() => {
    startTimeline()
  }, 100)
}

const startTimeline = () => {
  if (timelineStarted.value) return
  timelineStarted.value = true
  
  // Schedule title
  setTimeout(() => {
    showTitle.value = true
  }, timelineConfig.title.startTime)
  
  // Schedule animation start
  setTimeout(() => {
    // Wait for asset to be ready before playing
    const tryPlayAnimation = () => {
      const player = document.querySelector('dotlottie-player') as any
      if (player?.play) {
        player.play()
      }
    }
    
    if (isAssetReady('kyc-frente')) {
      tryPlayAnimation()
    } else {
      // Fallback: try to play anyway after a short delay
      setTimeout(tryPlayAnimation, 500)
    }
  }, timelineConfig.animation.startTime)
  
  // Schedule content (cards + button together)
  setTimeout(() => {
    showContent.value = true
  }, timelineConfig.content.startTime)
}

onMounted(() => {
  // Start timeline immediately when component mounts
  startTimeline()
})
</script>

<style scoped>
/* Title transitions */
.title-fade-enter-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.title-fade-enter-from {
  opacity: 0;
  transform: translateY(-10px) scale(0.98);
}

/* Card transitions */
.content-fade-enter-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.content-fade-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

</style>