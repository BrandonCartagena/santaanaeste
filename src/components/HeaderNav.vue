<template>
  <q-header elevated class="bg-primary text-white">
    <q-toolbar class="q-px-sm q-px-md-md no-wrap">
      <q-toolbar-title shrink class="feed-title text-weight-bold q-pa-none q-ml-xs q-ml-sm-md">
        <span @click="$router.push('/')" class="cursor-pointer">
          SAE
        </span>
      </q-toolbar-title>

      <q-space />

      <!-- Enlaces en pantallas medianas/grandes -->
      <div class="row items-center no-wrap">
        <q-btn flat no-caps label="Inicio" to="/" class="nav-btn" />
        <q-btn flat no-caps label="Canal de Denuncia" to="/reporte_antisoborno" class="nav-btn" />
        <q-btn flat no-caps label="Contacto" to="/contacto" class="nav-btn" />
      </div>
    </q-toolbar>
  </q-header>
</template>

<script setup>
defineOptions({
  name: 'HeaderNav',
})
</script>

<style lang="css">
/* Ajuste dinámico del título */
.feed-title {
  flex: 0 0 auto; /* Refuerza que nunca se encoja */
  font-size: clamp(1.35rem, 4.5vw, 2.65rem);
  font-weight: 900;
  line-height: 1.5;
  letter-spacing: -0.04em;
  white-space: nowrap;
  overflow: visible;
  text-overflow: clip;
}

/* Comportamiento por defecto de los botones en PC/Tablets */
.nav-btn {
  white-space: nowrap;
}

.nav-btn:hover {
  opacity: 0.75;
}

/* Ajustes específicos para móviles (pantallas menores a 600px) */
@media (max-width: 599px) {
  .nav-btn {
    font-size: 0.75rem;
    padding: 4px 6px;
    min-height: 32px;
  }
}
</style>