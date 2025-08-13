import { ref } from 'vue'

interface LottieAsset {
  id: string
  src: string
  data?: any
}

const lottieAssets: LottieAsset[] = [
  { id: 'kyc-character', src: '/KYCCharacter.lottie' },
  { id: 'kyc-frente', src: '/kyc_frente_1.json' },
  { id: 'kyc-back', src: '/KYC-Back.json' },
  { id: 'facescan', src: '/facescan.lottie' },
  { id: 'docccan', src: '/docccan.lottie' }
]

const preloadedAssets = ref<Map<string, any>>(new Map())
const isPreloading = ref(false)
const preloadProgress = ref(0)

export function useLottiePreloader() {
  const preloadLottieAssets = async () => {
    if (isPreloading.value || preloadedAssets.value.size > 0) return
    
    isPreloading.value = true
    preloadProgress.value = 0
    
    try {
      const promises = lottieAssets.map(async (asset, index) => {
        try {
          const response = await fetch(asset.src)
          const data = await response.json()
          
          preloadedAssets.value.set(asset.id, {
            ...asset,
            data,
            blob: URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }))
          })
          
          preloadProgress.value = ((index + 1) / lottieAssets.length) * 100
        } catch (error) {
          console.warn(`Failed to preload ${asset.src}:`, error)
        }
      })
      
      await Promise.all(promises)
    } catch (error) {
      console.error('Error preloading Lottie assets:', error)
    } finally {
      isPreloading.value = false
    }
  }
  
  const getLottieAsset = (id: string) => {
    return preloadedAssets.value.get(id)
  }
  
  const isAssetReady = (id: string) => {
    return preloadedAssets.value.has(id)
  }
  
  return {
    preloadLottieAssets,
    getLottieAsset,
    isAssetReady,
    isPreloading,
    preloadProgress,
    preloadedAssets
  }
}