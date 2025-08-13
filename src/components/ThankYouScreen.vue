<template>
  <div class="bg-brand-white rounded-2xl shadow-2xl p-8 text-center backdrop-blur-sm bg-opacity-95">
    <!-- Logo -->
    <div class="mb-8">
      <img 
        src="/thea_logo_negativo.png" 
        alt="Thea - Vision Beyond Visible" 
        class="h-16 mx-auto mb-4"
      />
      <div class="w-12 h-1 bg-brand-accent mx-auto rounded-full"></div>
    </div>
    
    <!-- Ícone de sucesso -->
    <div class="mb-6">
      <div class="w-16 h-16 bg-brand-gradient-light rounded-full mx-auto flex items-center justify-center mb-4">
        <svg class="w-8 h-8 text-brand-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
        </svg>
      </div>
    </div>
    
    <!-- Conteúdo -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-brand-primary mb-3">
        Muito Obrigado!
      </h1>
      <p class="text-brand-gray-600 leading-relaxed">
        Agradecemos por escolher nossa plataforma.<br>
        Sua confiança é fundamental para nós.
      </p>
    </div>
    
    <!-- Botões -->
    <div class="space-y-3">
      <button 
        @click="$emit('back')"
        class="w-full bg-brand-gray-100 hover:bg-brand-gray-200 text-brand-gray-700 font-medium py-4 px-6 rounded-xl transition-all duration-300"
      >
        Voltar
      </button>
      <button 
        @click="$emit('restart')"
        class="w-full bg-brand-gradient hover:shadow-lg text-white font-medium py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
      >
        Reiniciar
      </button>
    </div>
    
    <!-- Indicador de progresso -->
    <div class="flex justify-center mt-6 space-x-2">
      <div class="w-2 h-1 bg-brand-gray-300 rounded-full"></div>
      <div class="w-8 h-1 bg-brand-accent rounded-full"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineEmits<{
  back: []
  restart: []
}>()
</script>