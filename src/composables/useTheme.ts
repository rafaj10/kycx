import { ref, computed } from 'vue'

// Tipos para o sistema de cores
export interface BrandColors {
  primary: string
  secondary: string
  accent: string
  light: string
  white: string
  gray: {
    25: string
    50: string
    100: string
    200: string
    300: string
    400: string
    500: string
    600: string
    700: string
    800: string
    900: string
  }
  success: {
    50: string
    500: string
    600: string
  }
  error: {
    50: string
    500: string
    600: string
  }
  warning: {
    50: string
    500: string
    600: string
  }
}

export interface BrandConfig {
  name: string
  logo: string
  colors: BrandColors
  gradients: {
    primary: string
    light: string
  }
}

// Configurações de marca predefinidas
const brandConfigs: Record<string, BrandConfig> = {
  default: {
    name: 'BRAND',
    logo: '/thea_logo_negativo.png',
    colors: {
      primary: '#180432',
      secondary: '#430468',
      accent: '#9533b5',
      light: '#f7c4ac',
      white: '#ffffff',
      gray: {
        25: '#fcfcfd',
        50: '#f9fafb',
        100: '#f2f4f7',
        200: '#eaecf0',
        300: '#d0d5dd',
        400: '#98a2b3',
        500: '#667085',
        600: '#475467',
        700: '#344054',
        800: '#1d2939',
        900: '#101828',
      },
      success: {
        50: '#ecfdf3',
        500: '#10b981',
        600: '#059669',
      },
      error: {
        50: '#fef2f2',
        500: '#ef4444',
        600: '#dc2626',
      },
      warning: {
        50: '#fffbeb',
        500: '#f59e0b',
        600: '#d97706',
      }
    },
    gradients: {
      primary: 'linear-gradient(135deg, #180432 0%, #430468 50%, #9533b5 100%)',
      light: 'linear-gradient(135deg, #9533b5 0%, #f7c4ac 100%)',
    }
  },
  
  // Exemplo: Tema azul corporativo
  corporate: {
    name: 'CORPORATE',
    logo: '/corporate_logo.png',
    colors: {
      primary: '#1e3a8a',
      secondary: '#3b82f6',
      accent: '#60a5fa',
      light: '#dbeafe',
      white: '#ffffff',
      gray: {
        25: '#fcfcfd',
        50: '#f9fafb',
        100: '#f2f4f7',
        200: '#eaecf0',
        300: '#d0d5dd',
        400: '#98a2b3',
        500: '#667085',
        600: '#475467',
        700: '#344054',
        800: '#1d2939',
        900: '#101828',
      },
      success: {
        50: '#ecfdf3',
        500: '#10b981',
        600: '#059669',
      },
      error: {
        50: '#fef2f2',
        500: '#ef4444',
        600: '#dc2626',
      },
      warning: {
        50: '#fffbeb',
        500: '#f59e0b',
        600: '#d97706',
      }
    },
    gradients: {
      primary: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)',
      light: 'linear-gradient(135deg, #60a5fa 0%, #dbeafe 100%)',
    }
  },

  // Exemplo: Tema verde sustentável
  green: {
    name: 'ECO',
    logo: '/eco_logo.png',
    colors: {
      primary: '#064e3b',
      secondary: '#059669',
      accent: '#10b981',
      light: '#a7f3d0',
      white: '#ffffff',
      gray: {
        25: '#fcfcfd',
        50: '#f9fafb',
        100: '#f2f4f7',
        200: '#eaecf0',
        300: '#d0d5dd',
        400: '#98a2b3',
        500: '#667085',
        600: '#475467',
        700: '#344054',
        800: '#1d2939',
        900: '#101828',
      },
      success: {
        50: '#ecfdf3',
        500: '#10b981',
        600: '#059669',
      },
      error: {
        50: '#fef2f2',
        500: '#ef4444',
        600: '#dc2626',
      },
      warning: {
        50: '#fffbeb',
        500: '#f59e0b',
        600: '#d97706',
      }
    },
    gradients: {
      primary: 'linear-gradient(135deg, #064e3b 0%, #059669 50%, #10b981 100%)',
      light: 'linear-gradient(135deg, #10b981 0%, #a7f3d0 100%)',
    }
  }
}

// Estado reativo do tema atual
const currentBrandKey = ref<string>('default')

// Composable principal
export function useTheme() {
  const currentBrand = computed(() => brandConfigs[currentBrandKey.value])
  
  // Função para trocar tema
  const setBrand = (brandKey: string) => {
    if (brandConfigs[brandKey]) {
      currentBrandKey.value = brandKey
      applyThemeToDOM()
    }
  }
  
  // Função para carregar tema de API/URL
  const loadBrandFromConfig = async (config?: Partial<BrandConfig>) => {
    if (config) {
      // Merge com configuração padrão
      const mergedConfig = {
        ...brandConfigs.default,
        ...config,
        colors: {
          ...brandConfigs.default.colors,
          ...config.colors
        }
      }
      
      brandConfigs.custom = mergedConfig
      setBrand('custom')
    }
  }
  
  // Aplicar tema ao DOM usando CSS custom properties
  const applyThemeToDOM = () => {
    const brand = currentBrand.value
    const root = document.documentElement
    
    // Aplicar cores principais
    root.style.setProperty('--brand-primary', brand.colors.primary)
    root.style.setProperty('--brand-secondary', brand.colors.secondary)
    root.style.setProperty('--brand-accent', brand.colors.accent)
    root.style.setProperty('--brand-light', brand.colors.light)
    root.style.setProperty('--brand-white', brand.colors.white)
    
    // Aplicar gradientes
    root.style.setProperty('--brand-gradient', brand.gradients.primary)
    root.style.setProperty('--brand-gradient-light', brand.gradients.light)
    
    // Aplicar escala de cinzas
    Object.entries(brand.colors.gray).forEach(([key, value]) => {
      root.style.setProperty(`--brand-gray-${key}`, value)
    })
    
    // Aplicar cores de estado
    Object.entries(brand.colors.success).forEach(([key, value]) => {
      root.style.setProperty(`--brand-success-${key}`, value)
    })
    
    Object.entries(brand.colors.error).forEach(([key, value]) => {
      root.style.setProperty(`--brand-error-${key}`, value)
    })
    
    Object.entries(brand.colors.warning).forEach(([key, value]) => {
      root.style.setProperty(`--brand-warning-${key}`, value)
    })
  }
  
  // Função para obter tema de query params ou localStorage
  const initializeTheme = () => {
    // 1. Verificar URL params
    const urlParams = new URLSearchParams(window.location.search)
    const themeParam = urlParams.get('theme')
    
    // 2. Verificar localStorage
    const savedTheme = localStorage.getItem('brand-theme')
    
    // 3. Usar tema da URL, depois localStorage, depois default
    const themeToUse = themeParam || savedTheme || 'default'
    
    setBrand(themeToUse)
    
    // Salvar no localStorage se veio da URL
    if (themeParam) {
      localStorage.setItem('brand-theme', themeParam)
    }
  }
  
  return {
    currentBrand,
    setBrand,
    loadBrandFromConfig,
    initializeTheme,
    availableBrands: Object.keys(brandConfigs)
  }
}