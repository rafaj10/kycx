<template>
  <div class="bg-white rounded-3xl p-8 animate-fade-in">
    <!-- Header -->
    <div class="text-center mb-6">
      <h1 class="text-xl font-bold text-brand-gray-900 mb-2">
        Assinatura Digital
      </h1>
      <p class="text-brand-gray-600 text-sm">
        Assine seu nome completo no campo abaixo
      </p>
    </div>
    
    <!-- Name to Sign -->
    <div class="mb-4">
      <div class="bg-brand-gray-50 rounded-xl p-4">
        <p class="text-sm text-brand-gray-600 mb-1">Assine:</p>
        <p class="text-lg font-semibold text-brand-gray-900">{{ nameToSign }}</p>
      </div>
    </div>
    
    <!-- Signature Canvas -->
    <div class="mb-8">
      <div class="bg-brand-gray-50 rounded-2xl p-4">
        <div class="bg-white rounded-xl overflow-hidden">
          <canvas 
            ref="signatureCanvas" 
            class="w-full h-32 cursor-crosshair border-b border-brand-gray-100"
            @mousedown="startDrawing"
            @mousemove="draw"
            @mouseup="stopDrawing"
            @mouseleave="stopDrawing"
            @touchstart="startDrawing"
            @touchmove="draw"
            @touchend="stopDrawing"
          ></canvas>
          
          <!-- Signature line -->
          <div class="px-6 pb-4">
            <div class="border-b border-brand-gray-300 border-dashed"></div>
            <p class="text-xs text-brand-gray-500 mt-2 text-center">{{ nameToSign }}</p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Action Buttons -->
    <div class="space-y-3 mb-8">
      <button 
        @click="$emit('next')"
        class="btn-primary"
      >
        Finalizar Verificação
      </button>
      
      <button 
        @click="clearSignature"
        class="w-full bg-brand-gray-100 hover:bg-brand-gray-200 text-brand-gray-700 font-medium py-3 px-6 rounded-xl transition-all duration-200"
      >
        Limpar Assinatura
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
import { ref, onMounted } from 'vue'

defineEmits<{
  next: []
  back: []
}>()

const nameToSign = 'Rafael Assis'
const signatureCanvas = ref<HTMLCanvasElement>()
let isDrawing = false
let ctx: CanvasRenderingContext2D | null = null

onMounted(() => {
  if (signatureCanvas.value) {
    ctx = signatureCanvas.value.getContext('2d')
    
    // Set canvas size properly
    const rect = signatureCanvas.value.getBoundingClientRect()
    signatureCanvas.value.width = rect.width
    signatureCanvas.value.height = rect.height
    
    if (ctx) {
      ctx.strokeStyle = '#374151'
      ctx.lineWidth = 2.5
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
    }
  }
})

const startDrawing = (e: MouseEvent | TouchEvent) => {
  isDrawing = true
  const rect = signatureCanvas.value?.getBoundingClientRect()
  if (!rect || !ctx) return
  
  const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
  const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
  
  ctx.beginPath()
  ctx.moveTo(clientX - rect.left, clientY - rect.top)
}

const draw = (e: MouseEvent | TouchEvent) => {
  if (!isDrawing || !ctx) return
  
  const rect = signatureCanvas.value?.getBoundingClientRect()
  if (!rect) return
  
  const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
  const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
  
  ctx.lineTo(clientX - rect.left, clientY - rect.top)
  ctx.stroke()
  
  e.preventDefault()
}

const stopDrawing = () => {
  isDrawing = false
}

const clearSignature = () => {
  if (ctx && signatureCanvas.value) {
    ctx.clearRect(0, 0, signatureCanvas.value.width, signatureCanvas.value.height)
  }
}
</script>