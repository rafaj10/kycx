<template>
  <div class="min-h-screen bg-gradient-to-br from-brand-gray-25 via-white to-brand-gray-50 relative">
    <!-- Theme Selector (apenas para desenvolvimento) -->
    <ThemeSelector v-if="showThemeSelector" />
    
    <!-- Progress Bar -->
    <div class="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm">
      <div class="progress-bar">
        <div 
          class="progress-fill" 
          :style="{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }"
        ></div>
      </div>
      
      <!-- Progress Steps -->
      <div class="px-4 py-3">
        <div class="flex items-center justify-center space-x-6">
          <!-- Documento Circle -->
          <div class="relative w-8 h-8">
            <div class="w-8 h-8 rounded-full overflow-hidden" :style="{ backgroundColor: 'var(--brand-gray-200)' }">
              <div 
                :class="[
                  'h-full transition-all duration-500 ease-out'
                ]"
                :style="{ 
                  width: `${getDocumentProgress()}%`,
                  backgroundColor: 'var(--brand-accent)'
                }"
              ></div>
            </div>
            <div class="absolute inset-0 flex items-center justify-center">
              <svg 
                v-if="isDocumentCompleted()"
                :class="[
                  'text-white transition-all duration-300',
                  isDocumentCompleted() ? 'w-5 h-5' : 'w-4 h-4'
                ]" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
              </svg>
              <svg 
                v-else
                class="w-4 h-4 text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
          </div>
          
          <!-- Selfie Circle -->
          <div class="relative w-8 h-8">
            <div class="w-8 h-8 rounded-full overflow-hidden" :style="{ backgroundColor: 'var(--brand-gray-200)' }">
              <div 
                :class="[
                  'h-full transition-all duration-500 ease-out'
                ]"
                :style="{ 
                  width: `${getSelfieProgress()}%`,
                  backgroundColor: 'var(--brand-accent)'
                }"
              ></div>
            </div>
            <div class="absolute inset-0 flex items-center justify-center">
              <svg 
                v-if="isSelfieCompleted()"
                :class="[
                  'text-white transition-all duration-300',
                  isSelfieCompleted() ? 'w-5 h-5' : 'w-4 h-4'
                ]" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
              </svg>
              <svg 
                v-else
                class="w-4 h-4 text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
          </div>
          
          <!-- Finalização Circle -->
          <div class="relative w-8 h-8">
            <div class="w-8 h-8 rounded-full overflow-hidden" :style="{ backgroundColor: 'var(--brand-gray-200)' }">
              <div 
                :class="[
                  'h-full transition-all duration-500 ease-out'
                ]"
                :style="{ 
                  width: `${getFinalizationProgress()}%`,
                  backgroundColor: 'var(--brand-accent)'
                }"
              ></div>
            </div>
            <div class="absolute inset-0 flex items-center justify-center">
              <svg 
                v-if="isFinalizationCompleted()"
                :class="[
                  'text-white transition-all duration-300',
                  isFinalizationCompleted() ? 'w-5 h-5' : 'w-4 h-4'
                ]" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
              </svg>
              <svg 
                v-else
                class="w-4 h-4 text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Main Content -->
    <div class="pt-10 flex items-start justify-center p-4 min-h-screen">
      <div class="w-full max-w-sm h-full">
        <!-- Screen Transitions -->
        <Transition name="slide" mode="out-in">
          <WelcomeScreen v-if="currentStep === 0" @next="nextStep" />
          <DocumentUploadScreen v-else-if="currentStep === 1" @next="nextStep" @back="prevStep" />
          <CameraSDKScreen v-else-if="currentStep === 2" @next="nextStep" @back="prevStep" />
          <DocumentValidationScreen v-else-if="currentStep === 3" @next="nextStep" @back="prevStep" />
          <DocumentBackScreen v-else-if="currentStep === 4" @next="nextStep" @back="prevStep" />
          <SelfieScreen v-else-if="currentStep === 5" @next="nextStep" @back="prevStep" />
          <SelfieCaptureScreen v-else-if="currentStep === 6" @next="nextStep" @back="prevStep" />
          <TermsScreen v-else-if="currentStep === 7" @next="nextStep" @back="prevStep" />
          <SignatureScreen v-else-if="currentStep === 8" @next="nextStep" @back="prevStep" />
          <CompletionScreen v-else @restart="restart" />
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTheme } from './composables/useTheme'
import ThemeSelector from './components/ThemeSelector.vue'
import WelcomeScreen from './components/WelcomeScreen.vue'
import DocumentUploadScreen from './components/DocumentUploadScreen.vue'
import CameraSDKScreen from './components/CameraSDKScreen.vue'
import DocumentValidationScreen from './components/DocumentValidationScreen.vue'
import DocumentBackScreen from './components/DocumentBackScreen.vue'
import SelfieScreen from './components/SelfieScreen.vue'
import SelfieCaptureScreen from './components/SelfieCaptureScreen.vue'
import TermsScreen from './components/TermsScreen.vue'
import SignatureScreen from './components/SignatureScreen.vue'
import CompletionScreen from './components/CompletionScreen.vue'

const { currentBrand } = useTheme()

// Mostrar seletor de tema apenas em desenvolvimento
const showThemeSelector = ref(import.meta.env.DEV)

const currentStep = ref(0)
const totalSteps = 10

const nextStep = () => {
  if (currentStep.value < totalSteps - 1) {
    currentStep.value++
  }
}

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const restart = () => {
  currentStep.value = 0
}

// Progress calculation functions
const getDocumentProgress = () => {
  if (currentStep.value === 0) return 0
  if (currentStep.value >= 4) return 100
  // Steps 1-3 for document (3 steps total)
  return Math.min(((currentStep.value) / 3) * 100, 100)
}

const getSelfieProgress = () => {
  if (currentStep.value < 4) return 0
  if (currentStep.value >= 6) return 100
  // Steps 4-5 for selfie (2 steps total)
  return Math.min(((currentStep.value - 3) / 2) * 100, 100)
}

const getFinalizationProgress = () => {
  if (currentStep.value < 6) return 0
  if (currentStep.value >= 10) return 100
  // Steps 6-9 for finalization (4 steps total)
  return Math.min(((currentStep.value - 5) / 4) * 100, 100)
}

// Helper functions to check if step is completed
const isDocumentCompleted = () => currentStep.value >= 4
const isSelfieCompleted = () => currentStep.value >= 6
const isFinalizationCompleted = () => currentStep.value >= 10
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>