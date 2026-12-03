<template>
  <section class="hero-wrapper q-mb-lg">
    <q-carousel
      v-model="slide"
      animated
      infinite
      keep-alive
      :autoplay="items.length > 1 ? 7500 : false"
      transition-prev="fade"
      transition-next="fade"
      transition-duration="1500"
      class="hero-carousel"
      height="clamp(560px, 85vh, 900px)"
    >
      <q-carousel-slide
        v-for="item in items"
        :key="item.id"
        :name="item.id"
        :img-src="item.image"
        class="hero-slide"
      >
        <div class="hero-overlay"></div>
      </q-carousel-slide>
    </q-carousel>

    <!-- 🔹 Contenido que vive SOBRE el carrusel -->
    <div class="hero-content">
      <div class="container q-pa-md q-pa-lg-md">
        <div class="row q-col-gutter-xl items-center">
          <!-- 🟢 Welcome a la izquierda -->
          <div class="col-12 col-md-5">
            <div class="welcome-text text-white">
              <div class="text-overline text-weight-bold" style="letter-spacing: 3px">
                BIENVENIDO
              </div>
              <h1 class="text-h2 text-weight-bold q-mt-sm q-mb-md welcome-title">
                Tu municipio,<br />más cerca de ti
              </h1>
              <p class="text-body1 text-grey-3 q-mb-lg welcome-subtitle">
                Accede a los servicios y trámites más consultados por los ciudadanos en un solo lugar.
              </p>
              <q-btn
                color="primary"
                unelevated
                no-caps
                label="Comenzar"
                icon-right="arrow_forward"
                @click="onComenzarClick"
              />
            </div>
          </div>

          <!-- 🟢 Grid (u otro contenido) entra por slot -->
          <div class="col-12 col-md-7" id="servicios-rapidos-target">
            <slot />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useHeroStore } from '../stores/herostore'

defineOptions({ name: 'HeroBanner' })

const props = defineProps({
  workerUrl: {
    type: String,
    default: '',
  },
})

const heroStore = useHeroStore()
const items = computed(() => heroStore.items)
const slide = ref(heroStore.items[0]?.id || '')

watch(
  items,
  (newItems) => {
    if (newItems.length && !newItems.some((item) => item.id === slide.value)) {
      slide.value = newItems[0].id
    }
  },
  { immediate: true }
)

onMounted(() => {
  heroStore.fetchHeroImages(props.workerUrl)
})

const onComenzarClick = () => {
  const target = document.getElementById('servicios-rapidos-target')
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  window.dispatchEvent(new CustomEvent('activar-halo-servicios'))
}
</script>

<style scoped>
.hero-wrapper {
  position: relative;
  isolation: isolate;
  height: clamp(560px, 85vh, 900px);
  overflow: hidden;
  border-radius: 0 0 clamp(16px, 3vw, 32px) clamp(16px, 3vw, 32px);
}

.hero-carousel {
  overflow: hidden;
}

:deep(.q-carousel__slide) {
  padding: 0 !important;
  background-size: cover !important;
  background-position: center !important;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(0, 0, 0, 0.75) 0%,
    rgba(0, 0, 0, 0.25) 60%,
    transparent 100%
  );
  z-index: 1;
  pointer-events: none;
}

.hero-content {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  pointer-events: none;
  padding-top: 64px;
  padding-bottom: 24px;
  box-sizing: border-box;
}

.hero-content .container {
  pointer-events: auto;
  width: 100%;
}

.container {
  max-width: 1180px;
  margin: 0 auto;
}

.welcome-title {
  line-height: 1.05;
  text-shadow: 0 2px 24px rgba(0, 0, 0, 0.55);
}

.welcome-subtitle {
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.5);
  max-width: 46ch;
}

@media (max-width: 1023px) {
  .hero-wrapper {
    height: auto;
    min-height: 100vh;
    min-height: 100dvh;
  }

  .hero-carousel {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100% !important;
  }

  .hero-content {
    position: relative;
    inset: auto;
    height: auto;
    min-height: 100vh;
    min-height: 100dvh;
    display: block;
    padding-top: 88px;
    padding-bottom: 3rem;
  }

  .welcome-text {
    text-align: center;
  }
  .welcome-subtitle {
    margin-left: auto;
    margin-right: auto;
  }
  .welcome-title {
    font-size: 2rem !important;
    line-height: 1.15;
  }
}
</style>