import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import '@dotlottie/player-component'
import { useTheme } from './composables/useTheme'
import { useLottiePreloader } from './composables/useLottiePreloader'

const app = createApp(App)

// Inicializar tema antes de montar a aplicação
const { initializeTheme } = useTheme()
initializeTheme()

// Precarregar assets Lottie
const { preloadLottieAssets } = useLottiePreloader()
preloadLottieAssets()

app.mount('#app')
