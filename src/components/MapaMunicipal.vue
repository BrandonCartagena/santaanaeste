<template>
  <section class="mapa-municipal q-mb-xl">
    <!-- Encabezado -->
    <div class="row items-end justify-between q-mb-lg q-col-gutter-md">
      <div class="col-12 col-md-auto">
        <div class="row items-center q-gutter-x-sm">
          <h2 class="text-h4 text-weight-bold q-my-none text-white">
            {{ titulo }}
          </h2>
          <q-icon color="white" size="34px" name="sym_o_map" />
        </div>
        <p class="text-subtitle2 text-grey-3 q-mt-xs q-mb-none">
          {{ subtitulo }}
        </p>
      </div>

      <!-- Filtros por distrito y controles de mapa -->
      <div class="col-12 col-md-auto row items-center q-gutter-sm">
        <div class="filter-pills">
          <button
            v-for="opcion in filtrosDistrito"
            :key="opcion.value"
            type="button"
            class="filter-pill"
            :class="{ 'filter-pill--active': filtroDistrito === opcion.value }"
            @click="cambiarFiltro(opcion.value)"
          >
            {{ opcion.label }}
          </button>
        </div>

        <q-btn
          unelevated
          rounded
          no-caps
          color="white"
          text-color="primary"
          :icon="modoSatelite ? 'sym_o_map' : 'sym_o_satellite_alt'"
          :label="modoSatelite ? 'Mapa' : 'Satélite'"
          class="text-weight-bold"
          @click="toggleCapaBase"
        />

        <q-btn
          round
          unelevated
          color="white"
          text-color="primary"
          icon="sym_o_center_focus_strong"
          @click="centrarMapa"
        >
          <q-tooltip>Centrar en Santa Ana Este</q-tooltip>
        </q-btn>
      </div>
    </div>

    <!-- Tarjeta principal -->
    <q-card class="custom-card map-card overflow-hidden">
      <div class="row no-wrap-md">
        <!-- Panel izquierdo: Lista o Detalle con galería de imágenes -->
        <div class="col-12 col-md-4 map-sidebar column no-wrap">
          <!-- Vista de detalle del punto seleccionado -->
          <div v-if="puntoSeleccionado" class="column fit justify-between">
            <div>
              <!-- Botón volver a la lista -->
              <div class="row items-center justify-between q-px-md q-py-sm bg-grey-1 border-bottom-subtle">
                <q-btn
                  flat
                  dense
                  no-caps
                  color="primary"
                  icon="sym_o_arrow_back"
                  label="Todos los lugares"
                  @click="limpiarSeleccion"
                />
                <q-badge
                  rounded
                  :style="{
                    backgroundColor: getDistritoMeta(puntoSeleccionado.distrito).color,
                  }"
                  :label="getDistritoMeta(puntoSeleccionado.distrito).label"
                />
              </div>

              <!-- Carrusel de imágenes del punto de interés -->
              <div class="detail-gallery bg-grey-9">
                <q-carousel
                  v-if="imagenesActivas.length"
                  v-model="slideImagen"
                  animated
                  swipeable
                  :arrows="imagenesActivas.length > 1"
                  :navigation="imagenesActivas.length > 1"
                  infinite
                  control-color="white"
                  height="210px"
                  class="bg-grey-9"
                >
                  <q-carousel-slide
                    v-for="(imgUrl, idx) in imagenesActivas"
                    :key="`${puntoSeleccionado.id}-img-${idx}`"
                    :name="idx"
                    class="q-pa-none"
                  >
                    <q-img
                      :src="imgUrl"
                      fit="cover"
                      class="fit"
                      spinner-color="white"
                    >
                      <template #error>
                        <div class="absolute-full flex flex-center bg-grey-3 text-grey-7 column">
                          <q-icon name="sym_o_broken_image" size="32px" />
                          <span class="text-caption q-mt-xs">Imagen no disponible</span>
                        </div>
                      </template>
                    </q-img>
                  </q-carousel-slide>
                </q-carousel>

                <div
                  v-else
                  class="flex flex-center column text-grey-5"
                  style="height: 210px"
                >
                  <q-icon name="sym_o_photo_library" size="40px" />
                  <span class="text-caption q-mt-xs">Sin imágenes registradas</span>
                </div>
              </div>

              <!-- Nombre y descripción -->
              <div class="q-pa-md">
                <div class="text-h6 text-weight-bold text-grey-10 q-mb-xs">
                  {{ puntoSeleccionado.nombre }}
                </div>
                <p class="text-body2 text-grey-8 q-mb-none detail-description">
                  {{ puntoSeleccionado.descripcion }}
                </p>
              </div>
            </div>

            <!-- Botón cómo llegar -->
            <div class="q-pa-md border-top-subtle bg-grey-1">
              <q-btn
                unelevated
                rounded
                no-caps
                color="primary"
                class="full-width text-weight-medium"
                icon="sym_o_directions"
                label="Cómo llegar en Google Maps"
                :href="getGoogleMapsUrl(puntoSeleccionado)"
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
          </div>

          <!-- Vista de lista de puntos de interés -->
          <div v-else class="column fit justify-between">
            <div class="q-pa-md sidebar-scroll col">
              <div class="row items-center justify-between q-mb-sm">
                <span class="text-caption text-weight-bold text-uppercase text-primary">
                  Puntos de interés
                </span>
                <q-badge
                  rounded
                  color="primary"
                  :label="`${puntosFiltrados.length} ${
                    puntosFiltrados.length === 1 ? 'lugar' : 'lugares'
                  }`"
                />
              </div>

              <!-- Estado de carga -->
              <div v-if="cargando" class="q-gutter-y-sm q-mt-sm">
                <q-skeleton v-for="n in 3" :key="n" type="QToolbar" height="64px" />
              </div>

              <!-- Estado vacío -->
              <div v-else-if="!puntosFiltrados.length" class="text-center q-pa-lg text-grey-6">
                <q-icon name="sym_o_location_off" size="36px" class="q-mb-xs" />
                <div class="text-body2">No hay puntos registrados para este filtro.</div>
              </div>

              <!-- Lista de lugares -->
              <q-list v-else separator class="q-gutter-y-xs">
                <q-item
                  v-for="punto in puntosFiltrados"
                  :key="punto.id"
                  clickable
                  v-ripple
                  class="zone-item rounded-borders"
                  @click="seleccionarPunto(punto)"
                >
                  <q-item-section avatar>
                    <q-avatar rounded size="46px" color="grey-2">
                      <img
                        v-if="punto.imagenes?.length"
                        :src="punto.imagenes[0]"
                        :alt="punto.nombre"
                        style="object-fit: cover"
                      />
                      <q-icon
                        v-else
                        name="sym_o_place"
                        :style="{ color: getDistritoMeta(punto.distrito).color }"
                      />
                    </q-avatar>
                  </q-item-section>

                  <q-item-section>
                    <q-item-label class="text-weight-bold text-grey-10">
                      {{ punto.nombre }}
                    </q-item-label>
                    <q-item-label caption lines="2" class="text-grey-7">
                      {{ punto.descripcion }}
                    </q-item-label>
                  </q-item-section>

                  <q-item-section side>
                    <q-icon name="sym_o_chevron_right" size="18px" color="grey-5" />
                  </q-item-section>
                </q-item>
              </q-list>
            </div>

            <!-- Leyenda de división visual de distritos -->
            <div class="q-pa-md bg-grey-1 border-top-subtle">
              <div class="text-caption text-weight-bold text-grey-8 q-mb-xs">
                Distritos de Santa Ana Este
              </div>
              <div class="row q-gutter-md">
                <div class="row items-center q-gutter-x-xs">
                  <span class="legend-dot" style="background: #1d4ed8" />
                  <span class="text-caption text-grey-8">Coatepeque</span>
                </div>
                <div class="row items-center q-gutter-x-xs">
                  <span class="legend-dot" style="background: #0d9488" />
                  <span class="text-caption text-grey-8">El Congo</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Contenedor del mapa Leaflet -->
        <div class="col-12 col-md-8 relative-position">
          <div ref="mapContainer" class="leaflet-map-box" />
        </div>
      </div>
    </q-card>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

defineOptions({ name: 'MapaMunicipal' })

const props = defineProps({
  titulo: {
    type: String,
    default: 'Explora Santa Ana Este',
  },
  subtitulo: {
    type: String,
    default: 'Conoce los puntos de interés en los distritos de Coatepeque y El Congo',
  },
  // URL al JSON alojado en GitHub (raw.githubusercontent.com)
  jsonUrl: {
    type: String,
    default: () => import.meta.env.VITE_MAPA_PUNTOS_URL || '',
  },
  // Alternativa: pasar el array de puntos directamente desde un JSON local
  puntos: {
    type: Array,
    default: () => [],
  },
  // Opcional: URL a un GeoJSON oficial con los límites exactos de Coatepeque y El Congo
  distritosGeoJsonUrl: {
    type: String,
    default: '',
  },
})

const CENTRO_INICIAL = [13.902, -89.515]
const ZOOM_INICIAL = 12

const filtrosDistrito = [
  { label: 'Todos', value: 'all' },
  { label: 'Coatepeque', value: 'coatepeque' },
  { label: 'El Congo', value: 'el-congo' },
]

// Configuración visual tenue de ambos distritos
const DISTRITOS_CONFIG = {
  coatepeque: {
    label: 'Distrito de Coatepeque',
    color: '#1d4ed8',
    fillColor: '#3b82f6',
    // Polígono referencial aproximado (zona norte/oeste + área del lago)
    poligono: [
      [13.972, -89.568],
      [13.978, -89.505],
      [13.952, -89.472],
      [13.922, -89.498],
      [13.895, -89.512],
      [13.845, -89.528],
      [13.842, -89.578],
      [13.895, -89.588],
    ],
  },
  'el-congo': {
    label: 'Distrito de El Congo',
    color: '#0d9488',
    fillColor: '#14b8a6',
    // Polígono referencial aproximado (zona sur/este)
    poligono: [
      [13.952, -89.472],
      [13.942, -89.425],
      [13.882, -89.422],
      [13.828, -89.455],
      [13.835, -89.525],
      [13.845, -89.528],
      [13.895, -89.512],
      [13.922, -89.498],
    ],
  },
}

const mapContainer = ref(null)
const puntosInternos = ref([])
const cargando = ref(false)
const filtroDistrito = ref('all')
const puntoSeleccionado = ref(null)
const slideImagen = ref(0)
const modoSatelite = ref(false)

let map = null
let markersLayer = null
let distritosLayer = null
let capaMapa = null
let capaSatelite = null

const getDistritoMeta = (distrito) => {
  const key = String(distrito || '').toLowerCase()
  if (key.includes('congo')) return DISTRITOS_CONFIG['el-congo']
  return DISTRITOS_CONFIG.coatepeque
}

const listaPuntos = computed(() => {
  const base = props.puntos.length ? props.puntos : puntosInternos.value
  return base.filter((p) => Array.isArray(p?.coords) && p.coords.length === 2)
})

const puntosFiltrados = computed(() => {
  if (filtroDistrito.value === 'all') return listaPuntos.value
  return listaPuntos.value.filter((p) => {
    const d = String(p.distrito || '').toLowerCase()
    return filtroDistrito.value === 'el-congo'
      ? d.includes('congo')
      : d.includes('coatepeque')
  })
})

const imagenesActivas = computed(() => {
  const imgs = puntoSeleccionado.value?.imagenes
  return Array.isArray(imgs) ? imgs.filter(Boolean) : []
})

const getGoogleMapsUrl = (punto) => {
  const [lat, lng] = punto.coords
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
}

const crearIconoPin = (color, activo = false) =>
  L.divIcon({
    className: 'custom-leaflet-pin',
    html: `
      <div style="
        width: ${activo ? '34px' : '28px'};
        height: ${activo ? '34px' : '28px'};
        border-radius: 50% 50% 50% 0;
        background: ${color};
        transform: rotate(-45deg);
        border: 3px solid #ffffff;
        box-shadow: 0 4px 12px rgba(0,0,0,0.32);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #ffffff;
          transform: rotate(45deg);
        "></div>
      </div>
    `,
    iconSize: activo ? [34, 34] : [28, 28],
    iconAnchor: activo ? [17, 34] : [14, 28],
  })

const dibujarDistritos = async () => {
  if (!map || !distritosLayer) return
  distritosLayer.clearLayers()

  // Si se proporciona un GeoJSON oficial desde GitHub, lo usa
  if (props.distritosGeoJsonUrl) {
    try {
      const res = await fetch(props.distritosGeoJsonUrl)
      if (res.ok) {
        const geojson = await res.json()
        L.geoJSON(geojson, {
          style: (feature) => {
            const nombre = String(feature?.properties?.nombre || feature?.properties?.name || '')
            const meta = getDistritoMeta(nombre)
            return {
              color: meta.color,
              weight: 2,
              dashArray: '6 6',
              opacity: 0.65,
              fillColor: meta.fillColor,
              fillOpacity: 0.12,
            }
          },
        }).addTo(distritosLayer)
        return
      }
    } catch (err) {
      console.warn('No se pudo cargar GeoJSON de distritos, usando perímetros base:', err)
    }
  }

  // Perímetros visuales tenues por defecto para distinguir Coatepeque y El Congo
  Object.entries(DISTRITOS_CONFIG).forEach(([key, cfg]) => {
    const esActivo = filtroDistrito.value === 'all' || filtroDistrito.value === key
    L.polygon(cfg.poligono, {
      color: cfg.color,
      weight: esActivo ? 2 : 1,
      dashArray: '6 6',
      opacity: esActivo ? 0.65 : 0.25,
      fillColor: cfg.fillColor,
      fillOpacity: esActivo ? 0.13 : 0.04,
      interactive: false,
    }).addTo(distritosLayer)
  })
}

const renderizarMarcadores = () => {
  if (!map || !markersLayer) return
  markersLayer.clearLayers()

  puntosFiltrados.value.forEach((punto) => {
    const meta = getDistritoMeta(punto.distrito)
    const activo = puntoSeleccionado.value?.id === punto.id

    const marker = L.marker(punto.coords, {
      icon: crearIconoPin(meta.color, activo),
    })

    marker.bindTooltip(punto.nombre, {
      direction: 'top',
      offset: [0, -28],
    })

    marker.on('click', () => {
      seleccionarPunto(punto)
    })

    marker.addTo(markersLayer)
  })
}

const seleccionarPunto = (punto) => {
  puntoSeleccionado.value = punto
  slideImagen.value = 0
  renderizarMarcadores()
  if (map && punto.coords) {
    map.flyTo(punto.coords, 14, { duration: 0.8 })
  }
}

const limpiarSeleccion = () => {
  puntoSeleccionado.value = null
  renderizarMarcadores()
  centrarMapa()
}

const cambiarFiltro = (valor) => {
  filtroDistrito.value = valor
  puntoSeleccionado.value = null
  dibujarDistritos()
  renderizarMarcadores()
  centrarMapa()
}

const centrarMapa = () => {
  if (!map) return
  if (puntosFiltrados.value.length > 1) {
    const bounds = L.latLngBounds(puntosFiltrados.value.map((p) => p.coords))
    map.flyToBounds(bounds.pad(0.28), { duration: 0.7 })
  } else if (puntosFiltrados.value.length === 1) {
    map.flyTo(puntosFiltrados.value[0].coords, 13, { duration: 0.7 })
  } else {
    map.flyTo(CENTRO_INICIAL, ZOOM_INICIAL, { duration: 0.7 })
  }
}

const toggleCapaBase = () => {
  if (!map || !capaMapa || !capaSatelite) return
  modoSatelite.value = !modoSatelite.value
  if (modoSatelite.value) {
    map.removeLayer(capaMapa)
    capaSatelite.addTo(map)
  } else {
    map.removeLayer(capaSatelite)
    capaMapa.addTo(map)
  }
}

const cargarPuntosDesdeJson = async () => {
  if (props.puntos.length || !props.jsonUrl) return
  cargando.value = true
  try {
    const res = await fetch(props.jsonUrl)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    if (Array.isArray(data)) {
      puntosInternos.value = data
    }
  } catch (err) {
    console.warn('Error cargando puntos de interés desde JSON:', err)
  } finally {
    cargando.value = false
  }
}

watch(listaPuntos, () => {
  renderizarMarcadores()
  centrarMapa()
})

onMounted(async () => {
  if (!mapContainer.value) return

  map = L.map(mapContainer.value, {
    center: CENTRO_INICIAL,
    zoom: ZOOM_INICIAL,
    scrollWheelZoom: true,
  })

  map.on('click', () => map.scrollWheelZoom.enable())
  map.on('mouseout', () => map.scrollWheelZoom.disable())

  capaMapa = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
  })

  capaSatelite = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
      attribution: 'Tiles &copy; Esri',
      maxZoom: 18,
    }
  )

  capaMapa.addTo(map)
  distritosLayer = L.layerGroup().addTo(map)
  markersLayer = L.layerGroup().addTo(map)

  await dibujarDistritos()
  await cargarPuntosDesdeJson()
  renderizarMarcadores()
  centrarMapa()
})

onBeforeUnmount(() => {
  if (map) {
    map.remove()
    map = null
  }
})
</script>

<style lang="scss" scoped>
.map-card {
  border-radius: 20px;
  box-shadow: 0 20px 40px -15px rgba(11, 37, 89, 0.18);
}

.map-sidebar {
  border-right: 1px solid #e2e8f0;
  background: #ffffff;
  max-height: 520px;
}

.sidebar-scroll {
  overflow-y: auto;
}

.border-top-subtle {
  border-top: 1px solid #e2e8f0;
}

.border-bottom-subtle {
  border-bottom: 1px solid #e2e8f0;
}

.leaflet-map-box {
  width: 100%;
  height: 520px;
  z-index: 1;
}

.detail-description {
  line-height: 1.55;
}

.legend-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  display: inline-block;
  opacity: 0.85;
}

.zone-item {
  border: 1px solid transparent;
  transition: all 0.2s ease;

  &:hover {
    background: #f8fafc;
    border-color: rgba(var(--q-primary-rgb, 25, 118, 210), 0.2);
  }
}

.filter-pills {
  display: inline-flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.16);
  padding: 4px;
  border-radius: 999px;
  gap: 4px;
}

.filter-pill {
  border: none;
  background: transparent;
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
  }

  &--active {
    background: #ffffff;
    color: var(--q-primary);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
  }
}

@media (max-width: 1023px) {
  .map-sidebar {
    border-right: none;
    border-bottom: 1px solid #e2e8f0;
    max-height: none;
  }

  .leaflet-map-box {
    height: 380px;
  }
}
</style>
