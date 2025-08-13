<template>
  <div class="bg-white rounded-3xl p-4 sm:p-6 lg:p-8 animate-fade-in flex flex-col min-h-[calc(100vh-5rem)] sm:min-h-0 h-full">
    <!-- Main Content - Flex grow to fill available space -->
    <div class="flex-1 flex flex-col justify-center">
      <!-- Illustration -->
      <div class="text-center mb-6 sm:mb-8 lg:mb-10">
        <div class="relative mx-auto w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 mb-6 sm:mb-8">
          <!-- KYC Loading Animation -->
          <dotlottie-player
            :src="getLottieSource()"
            autoplay
            loop
            background="transparent"
            speed="1"
            mode="normal"
            class="w-full h-full drop-shadow-2xl"
          ></dotlottie-player>
          
          <!-- Decorative elements around animation - very subtle -->
          <div class="absolute -inset-4 rounded-full blur-xl animate-pulse-soft" style="background: var(--brand-accent); opacity: 0.03;"></div>
          <div class="absolute -inset-2 rounded-full animate-float" style="background: var(--brand-secondary); opacity: 0.02;"></div>
        </div>
        
        <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-gray-900 mb-3 sm:mb-4 lg:mb-6 leading-tight">
          Primeiro, vamos te conhecer
        </h1>
        
        <div class="space-y-3 sm:space-y-4">
          <p class="text-brand-gray-600 text-base sm:text-lg leading-relaxed">
            Prepare um dos seguintes documentos
          </p>
          
          <!-- Document types with better styling -->
          <div class="flex items-center justify-center space-x-2 sm:space-x-4">
            <span class="px-3 py-1 bg-brand-gray-100 text-brand-gray-700 text-sm sm:text-base font-medium rounded-full hover:bg-brand-gray-200 transition-colors cursor-default animate-bounce-soft" style="animation-delay: 0s;">Passaporte</span>
            <span class="text-brand-gray-400">|</span>
            <span class="px-3 py-1 bg-brand-gray-100 text-brand-gray-700 text-sm sm:text-base font-medium rounded-full hover:bg-brand-gray-200 transition-colors cursor-default animate-bounce-soft" style="animation-delay: 0.5s;">RG</span>
            <span class="text-brand-gray-400">|</span>
            <span class="px-3 py-1 bg-brand-gray-100 text-brand-gray-700 text-sm sm:text-base font-medium rounded-full hover:bg-brand-gray-200 transition-colors cursor-default animate-bounce-soft" style="animation-delay: 1s;">CNH</span>
          </div>
        </div>
        
        <!-- Terms and Conditions with improved styling -->
        <div class="mt-6 sm:mt-8 lg:mt-10 p-4 sm:p-5 lg:p-6 bg-gradient-to-r from-brand-gray-50 to-brand-gray-25 rounded-2xl border border-brand-gray-100 shadow-sm">
          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0 mt-1">
              <div 
                :class="[
                  'w-6 h-6 sm:w-7 sm:h-7 rounded-lg border-2 flex items-center justify-center transition-all duration-300 cursor-pointer hover:scale-110 transform',
                  termsAccepted ? 'bg-brand-accent border-brand-accent shadow-lg' : 'border-brand-gray-300 hover:border-brand-accent/50'
                ]"
                @click="termsAccepted = !termsAccepted"
              >
                <svg 
                  v-if="termsAccepted"
                  class="w-4 h-4 sm:w-5 sm:h-5 text-white" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            </div>
            <div class="text-left flex-1">
              <p class="text-sm sm:text-base text-brand-gray-700 leading-relaxed">
                Concordo com os 
                <button 
                  @click="showTermsModal = true"
                  class="text-brand-accent font-semibold underline hover:text-brand-secondary transition-colors inline hover:scale-105 transform"
                >
                  Termos e Condições
                </button>
                e
                <button 
                  @click="showTermsModal = true"
                  class="text-brand-accent font-semibold underline hover:text-brand-secondary transition-colors inline hover:scale-105 transform"
                >
                  Política de Privacidade
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Bottom Section - Fixed at bottom -->
    <div class="flex-shrink-0">
      <!-- CTA Button with enhanced styling -->
      <button 
        @click="$emit('next')"
        :disabled="!termsAccepted"
        :class="[
          'btn-primary w-full mb-4 sm:mb-6 text-lg sm:text-xl font-bold py-5 sm:py-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 relative overflow-hidden',
          !termsAccepted && 'opacity-50 cursor-not-allowed'
        ]"
      >
        <span class="flex items-center justify-center space-x-2">
          <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <span>Escolher documento</span>
        </span>
      </button>
      
      <!-- Footer with enhanced styling -->
      <div class="text-center">
        <div class="flex items-center justify-center space-x-3">
          <div class="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-brand-gray-900 to-brand-gray-800 rounded-lg flex items-center justify-center shadow-md">
            <span class="text-white text-sm sm:text-base font-bold">{{ currentBrand.name.charAt(0) }}</span>
          </div>
          <span class="text-base sm:text-lg font-bold text-brand-gray-700">{{ currentBrand.name }}</span>
        </div>
      </div>
    </div>
    
    <!-- Terms Modal -->
    <div 
      v-if="showTermsModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      @click="showTermsModal = false"
    >
      <div 
        class="bg-white rounded-3xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto shadow-2xl"
        @click.stop
      >
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-bold text-brand-gray-900">Termos e Condições</h2>
          <button 
            @click="showTermsModal = false"
            :style="termsAccepted ? { 
              backgroundColor: 'var(--brand-accent)', 
              borderColor: 'var(--brand-accent)' 
            } : {}"
            :class="[
              'w-8 h-8 flex items-center justify-center rounded-full hover:bg-brand-gray-100 transition-colors',
              termsAccepted ? '' : 'border-brand-gray-300'
            ]"
          >
            <svg class="w-5 h-5 text-brand-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div class="space-y-4 text-sm text-brand-gray-700">
          <div>
            <h3 class="font-semibold mb-2">Acordo de Processamento de Dados</h3>
            <p>Ao continuar, você concorda que podemos processar seus dados pessoais para fins de verificação de identidade, de acordo com as leis de proteção de dados aplicáveis (LGPD).</p>
          </div>
          
          <div>
            <h3 class="font-semibold mb-2">Verificação de Identidade</h3>
            <p>Usamos seus documentos e dados biométricos exclusivamente para fins de verificação. Seus dados são criptografados e armazenados com segurança máxima.</p>
          </div>
          
          <div>
            <h3 class="font-semibold mb-2">Retenção de Dados</h3>
            <p>Seus dados de verificação serão mantidos pelo período mínimo exigido por lei e nossas obrigações de conformidade, conforme estabelecido pela LGPD.</p>
          </div>
          
          <div>
            <h3 class="font-semibold mb-2">Seus Direitos</h3>
            <p>Você tem direito ao acesso, correção, exclusão e portabilidade dos seus dados pessoais, conforme previsto na Lei Geral de Proteção de Dados.</p>
          </div>
        </div>
        
        <button 
          @click="showTermsModal = false"
          class="w-full mt-6 bg-brand-accent hover:bg-brand-secondary text-white font-medium py-3 px-6 rounded-xl transition-colors"
        >
          Entendi
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useLottiePreloader } from '../composables/useLottiePreloader'
import { useTheme } from '../composables/useTheme'

defineEmits<{
  next: []
}>()

const termsAccepted = ref(false)
const showTermsModal = ref(false)
const { getLottieAsset } = useLottiePreloader()
const { currentBrand } = useTheme()

const getLottieSource = () => {
  const asset = getLottieAsset('kyc-character')
  return asset?.blob || '/KYCCharacter.lottie'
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