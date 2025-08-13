<template>
  <div class="bg-white rounded-3xl p-8 animate-fade-in">
    <!-- Header -->
    <div class="text-center mb-6">
      <h1 class="text-xl font-bold text-brand-gray-900 mb-2">
        Verificar qualidade
      </h1>
      <p class="text-brand-gray-600 text-sm leading-relaxed mb-4">
        Certifique-se de que a imagem está nítida, sem borrão ou reflexo.
      </p>
    </div>
    
    <!-- Selfie Preview -->
    <div class="mb-6">
      <div class="relative rounded-2xl overflow-hidden bg-brand-gray-100">
        <img 
          src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop&crop=face" 
          alt="Selfie preview" 
          class="w-full h-64 object-cover"
        />
        
        <!-- Enlarge button -->
        <button class="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path>
          </svg>
        </button>
      </div>
    </div>
    
    <!-- Action Buttons -->
    <div class="space-y-3 mb-6">
      <button 
        @click="$emit('next')"
        class="btn-primary"
      >
        Enviar
      </button>
      
      <button class="btn-secondary">
        Tirar Novamente
      </button>
    </div>
    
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
  next: []
  back: []
}>()
</script>