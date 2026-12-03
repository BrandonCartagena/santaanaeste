<template>
  <q-page>
    <HeroBanner>
      <QuickServicesGrid />
    </HeroBanner>

    <div class="container q-pa-md q-pa-lg-md">
      <NewsFeed
        :posts="newsStore.posts"
        :loading="newsStore.loading"
        :error="newsStore.error"
        @refresh="newsStore.fetchNews({ force: true })"
      />
    </div>
    <div class="container q-pa-md q-pa-lg-md">
      <MapaMunicipal
        titulo="Explora Santa Ana Este"
        subtitulo="Lugares destacados en Coatepeque y El Congo"
        json-url="https://raw.githubusercontent.com/BrandonCartagena/puntosdeinteres/main/puntos_interes.json"
      />
    </div>
  </q-page>
</template>

<script setup>
import { onMounted } from 'vue'
import HeroBanner from '../components/HeroBanner.vue'
import NewsFeed from '../components/NewsFeed.vue'
import QuickServicesGrid from '../components/QuickServicesGrid.vue'
import { useNewsStore } from '../stores/newsStore'
import MapaMunicipal from '@/components/MapaMunicipal.vue'

defineOptions({
  name: 'IndexPage',
})

const newsStore = useNewsStore()

onMounted(() => {
  newsStore.fetchNews()
})
</script>

<style scoped>
.container {
  max-width: 1180px;
  margin: 0 auto;
}

</style>