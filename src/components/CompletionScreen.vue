<template>
  <div class="bg-white rounded-3xl p-8 animate-fade-in text-center">
    <!-- Success Illustration -->
    <div class="mb-8">
      <div class="relative mx-auto w-32 h-32 mb-6">
        <!-- Success checkmark with animation -->
        <div class="w-24 h-24 bg-brand-success-500 rounded-full mx-auto flex items-center justify-center animate-scale-in">
          <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        
        <!-- Floating particles -->
        <div class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
          <div class="w-2 h-2 bg-brand-accent rounded-full animate-bounce"></div>
        </div>
        <div class="absolute top-4 right-4">
          <div class="w-1.5 h-1.5 bg-brand-light rounded-full animate-pulse" style="animation-delay: 1s;"></div>
        </div>
        <div class="absolute top-4 left-4">
          <div class="w-1.5 h-1.5 bg-brand-secondary rounded-full animate-pulse" style="animation-delay: 2s;"></div>
        </div>
      </div>
      
      <h1 class="text-2xl font-bold text-brand-gray-900 mb-2">
        Tudo pronto!
      </h1>
      <p class="text-brand-gray-600 leading-relaxed">
        Vamos analisar todas as informações e você receberá um e-mail ou SMS com o status em breve.
      </p>
    </div>
    
    <!-- Action Button -->
    <button 
      @click="$emit('restart')"
      class="btn-primary mb-8"
    >
      Finalizar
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
defineEmits<{
  restart: []
}>()
</script>