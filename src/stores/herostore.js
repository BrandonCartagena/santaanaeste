import { defineStore } from 'pinia'
import { ref } from 'vue'

const fallbackItems = [
  {
    id: 'slide-1',
    title: 'Avisos Municipales',
    image:
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'slide-2',
    title: 'Proyectos Comunitarios',
    image:
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'slide-3',
    title: 'Servicios en Linea',
    image:
      'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80',
  },
]

const preloadImage = (url) =>
  new Promise((resolve) => {
    const img = new Image()
    img.referrerPolicy = 'no-referrer'
    img.onload = () => resolve(true)
    img.onerror = () => resolve(false)
    img.src = url
  })

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const useHeroStore = defineStore('hero', () => {
  const items = ref([...fallbackItems])
  const loaded = ref(false)
  const loading = ref(false)
  const error = ref('')

  async function fetchHeroImages(customUrl = '', { force = false } = {}) {
    // Si ya se cargaron o están cargándose en esta sesión, no vuelve a pedir al Worker
    if ((loaded.value && !force) || loading.value) {
      return items.value
    }

    const workerUrl = customUrl || import.meta.env.VITE_HERO_WORKER_URL || 'https://driver-manage.brandonsteven2017.workers.dev/'
    if (!workerUrl) {
      return items.value
    }

    loading.value = true
    error.value = ''

    try {
      const response = await fetch(workerUrl)
      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status} al consultar el worker`)
      }

      const data = await response.json()
      const validSlides = Array.isArray(data)
        ? data.filter((item) => item && item.id && item.image)
        : []

      if (validSlides.length > 0) {
        // Marcamos como cargado desde el inicio para evitar peticiones duplicadas al cambiar de página
        loaded.value = true

        // 1. Carga inmediata de la primera imagen para mostrar rápido el Hero
        const firstOk = await preloadImage(validSlides[0].image)
        if (firstOk) {
          items.value = [validSlides[0]]
        }

        // 2. Carga progresiva del resto (una por una con pausa para evitar 429)
        for (let i = 1; i < validSlides.length; i++) {
          await delay(400)
          const ok = await preloadImage(validSlides[i].image)
          if (ok) {
            const exists = items.value.some((s) => s.id === validSlides[i].id)
            if (!exists) {
              items.value = [...items.value, validSlides[i]]
            }
          }
        }
      }
    } catch (err) {
      error.value = err?.message || 'No se pudieron cargar las imágenes'
      console.warn('Usando imágenes de respaldo en HeroBanner:', err)
    } finally {
      loading.value = false
    }

    return items.value
  }

  return {
    items,
    loaded,
    loading,
    error,
    fetchHeroImages,
  }
})