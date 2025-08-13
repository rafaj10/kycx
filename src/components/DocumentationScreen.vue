<template>
  <div class="bg-white rounded-3xl p-8 animate-fade-in">
    <!-- Document Type Selection -->
    <div class="text-center mb-8">
      <h1 class="text-xl font-bold text-brand-gray-900 mb-6">
        Escolha o Tipo de Documento
      </h1>
      <p class="text-brand-gray-600 text-sm mb-6">
        Certifique-se de que o documento inclui uma foto do seu rosto.
      </p>
    </div>
    
    <!-- Document Options -->
    <div class="space-y-3 mb-8">
      <button 
        v-for="doc in documents" 
        :key="doc.type"
        @click="selectDocument(doc.type)"
        :class="[
          'w-full p-4 rounded-2xl border-2 transition-all duration-200 text-left',
          selectedDocument === doc.type 
            ? 'border-brand-accent bg-brand-accent/5' 
            : 'border-brand-gray-200 hover:border-brand-accent/50'
        ]"
      >
        <div class="flex items-center space-x-4">
          <div class="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center">
            <component :is="doc.icon" class="w-6 h-6 text-brand-accent" />
          </div>
          <div class="flex-1">
            <h3 class="font-semibold text-brand-gray-900">{{ doc.name }}</h3>
            <p class="text-xs text-brand-gray-500">{{ doc.description }}</p>
          </div>
          <svg 
            v-if="selectedDocument === doc.type"
            class="w-5 h-5 text-brand-accent" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
      </button>
    </div>
    
    <!-- Continue Button -->
    <button 
      @click="$emit('next')"
      :disabled="!selectedDocument"
      :class="[
        'btn-primary mb-6',
        !selectedDocument && 'opacity-50 cursor-not-allowed'
      ]"
    >
      Continuar
    </button>
    
    <!-- Footer -->
    <div class="text-center">
      <p class="text-xs text-brand-gray-400 mb-2">POWERED BY</p>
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

const selectedDocument = ref('')

const documents = [
  {
    type: 'passport',
    name: 'Passaporte',
    description: 'International',
    icon: 'PassportIcon'
  },
  {
    type: 'id',
    name: 'RG/Carteira de Identidade',
    description: 'Documento brasileiro',
    icon: 'IdIcon'
  },
  {
    type: 'license',
    name: 'CNH',
    description: 'Carteira de motorista',
    icon: 'LicenseIcon'
  }
]

const selectDocument = (type: string) => {
  selectedDocument.value = type
}

// Simple icon components
const PassportIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
    </svg>
  `
}

const IdIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"></path>
    </svg>
  `
}

const LicenseIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path>
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"></path>
    </svg>
  `
}
</script>