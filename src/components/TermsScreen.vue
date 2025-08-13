<template>
  <div class="bg-white rounded-3xl p-8 animate-fade-in">
    <!-- Header -->
    <div class="text-center mb-8">
      <h1 class="text-xl font-bold text-brand-gray-900 mb-2">
        Termos e Condições
      </h1>
      <p class="text-brand-gray-600 text-sm leading-relaxed">
        Por favor, revise e aceite nossos termos para continuar
      </p>
    </div>
    
    <!-- Terms Content -->
    <div class="mb-8">
      <div class="bg-brand-gray-50 rounded-2xl p-6 max-h-64 overflow-y-auto">
        <div class="space-y-4 text-sm text-brand-gray-700">
          <p class="font-semibold">Acordo de Processamento de Dados</p>
          <p>Ao continuar, você concorda que podemos processar seus dados pessoais para fins de verificação de identidade, de acordo com as leis de proteção de dados aplicáveis.</p>
          
          <p class="font-semibold">Verificação de Identidade</p>
          <p>Usamos seus documentos e dados biométricos exclusivamente para fins de verificação. Seus dados são criptografados e armazenados com segurança.</p>
          
          <p class="font-semibold">Retenção de Dados</p>
          <p>Seus dados de verificação serão mantidos pelo período mínimo exigido por lei e nossas obrigações de conformidade.</p>
        </div>
      </div>
    </div>
    
    <!-- Consent Checkbox -->
    <div class="mb-8">
      <label class="flex items-start space-x-3 cursor-pointer">
        <div class="flex-shrink-0 mt-1">
          <div 
            :class="[
              'w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200',
              agreed ? '' : 'border-brand-gray-300'
            ]"
            :style="agreed ? { 
              backgroundColor: 'var(--brand-accent)', 
              borderColor: 'var(--brand-accent)' 
            } : {}"
            @click="agreed = !agreed"
          >
            <svg 
              v-if="agreed"
              class="w-3 h-3 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
        </div>
        <div>
          <p class="text-sm text-brand-gray-700">
            Eu concordo com os <span class="text-thea-primary font-medium">Termos e Condições</span> e <span class="text-thea-primary font-medium">Política de Privacidade</span>
          </p>
        </div>
      </label>
    </div>
    
    <!-- Action Button -->
    <button 
      @click="$emit('next')"
      :disabled="!agreed"
      :class="[
        'btn-primary mb-8',
        !agreed && 'opacity-50 cursor-not-allowed'
      ]"
    >
      Concordo e continuar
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
import { ref } from 'vue'

defineEmits<{
  next: []
  back: []
}>()

const agreed = ref(false)
</script>