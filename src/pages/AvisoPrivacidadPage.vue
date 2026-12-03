<template>
  <q-page class="q-pa-md q-pa-lg-xl bg-patron-ondas">
    <div class="container">
      <!-- Encabezado de página -->
      <div class="q-mb-xl">
        <div class="row items-center q-gutter-x-md">
          <h1 class="text-h3 text-weight-bold q-my-none text-white">
            Aviso de Privacidad
          </h1>
          <q-icon color="white" size="48px" name="sym_o_shield_lock" />
        </div>
        <p class="text-subtitle1 text-grey-3 q-mt-sm q-mb-none">
          Municipalidad de Santa Ana Este · Protección de datos y confidencialidad
        </p>
      </div>

      <!-- Tarjeta principal -->
      <q-card class="custom-card legal-card">
        <q-card-section class="q-pa-lg q-pa-md-xl">
          <!-- Resumen destacado -->
          <q-banner rounded class="highlight-banner q-mb-xl">
            <template #avatar>
              <div class="banner-icon-badge row flex-center">
                <q-icon name="sym_o_verified_user" size="24px" color="primary" />
              </div>
            </template>
            <div class="text-weight-bold text-primary q-mb-xs">
              Compromiso con tu privacidad y anonimato
            </div>
            <div class="text-body2 text-grey-9">
              Este portal informativo y su canal de denuncias están diseñados para
              proteger tu identidad. La navegación de trámites no requiere
              registro y las denuncias pueden realizarse de forma completamente
              anónima.
            </div>
          </q-banner>

          <div class="q-gutter-y-lg">
            <!-- 1. Responsable del portal -->
            <section class="legal-section">
              <div class="section-header row items-center q-gutter-x-sm q-mb-sm">
                <q-icon name="sym_o_admin_panel_settings" size="22px" color="primary" />
                <h2 class="section-title q-my-none">
                  1. Responsable del Portal y Contacto
                </h2>
              </div>
              <p class="legal-text">
                El presente portal es administrado por el Área de Tecnologías de
                la Información (IT) de la
                <strong>Municipalidad de Santa Ana Este</strong>, encargada de
                supervisar el código del sitio, velar por la integridad de los
                datos mostrados o solicitados y administrar técnicamente el canal
                de denuncias para asegurar la confidencialidad y el anonimato de
                cada reporte.
              </p>
            </section>

            <q-separator />

            <!-- 2. Datos que se recopilan -->
            <section class="legal-section">
              <div class="section-header row items-center q-gutter-x-sm q-mb-sm">
                <q-icon name="sym_o_database" size="22px" color="primary" />
                <h2 class="section-title q-my-none">
                  2. Datos que se Recopilan
                </h2>
              </div>

              <div class="row q-col-gutter-md q-mt-xs">
                <div class="col-12 col-md-6">
                  <div class="sub-box fit">
                    <div class="row items-center q-gutter-x-xs text-primary text-weight-bold q-mb-xs">
                      <q-icon name="sym_o_info" size="18px" />
                      <span>Navegación informativa</span>
                    </div>
                    <p class="legal-text q-mb-none">
                      Consultar la información de trámites y servicios no
                      requiere registro ni entrega de datos personales. Los
                      requisitos publicados corresponden a los definidos por la
                      Municipalidad como indispensables para cada diligencia; si
                      en ventanilla se le solicitara información personal
                      adicional que no figure en los requisitos publicados, le
                      recomendamos consultar con el personal o supervisor del
                      área correspondiente para aclarar sus dudas.
                    </p>
                  </div>
                </div>

                <div class="col-12 col-md-6">
                  <div class="sub-box fit">
                    <div class="row items-center q-gutter-x-xs text-primary text-weight-bold q-mb-xs">
                      <q-icon name="sym_o_visibility_off" size="18px" />
                      <span>Canal de denuncia</span>
                    </div>
                    <p class="legal-text q-mb-none">
                      El formulario del portal de denuncias está diseñado para
                      mantener al denunciante en el anonimato, por lo que no
                      solicita nombre, DUI, número de teléfono ni datos de
                      contacto personal. Hacemos hincapié en que evite incluir
                      datos propios dentro de la descripción de los hechos o en
                      los archivos adjuntos si desea preservar su anonimato.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <q-separator />

            <!-- 3. Finalidad del tratamiento -->
            <section class="legal-section">
              <div class="section-header row items-center q-gutter-x-sm q-mb-sm">
                <q-icon name="sym_o_policy" size="22px" color="primary" />
                <h2 class="section-title q-my-none">
                  3. Finalidad del Tratamiento
                </h2>
              </div>
              <p class="legal-text">
                La información proporcionada en el canal de denuncias tiene como
                única finalidad
                <strong>prevenir, detectar y sancionar actos de corrupción</strong>
                dentro de la gestión pública local, garantizando un medio seguro
                para que ciudadanos, empleados y proveedores reporten
                irregularidades sin temor a represalias.
              </p>
            </section>

            <q-separator />

            <!-- 4. Uso de terceros y transmisión de datos -->
            <section class="legal-section">
              <div class="section-header row items-center q-gutter-x-sm q-mb-sm">
                <q-icon name="sym_o_hub" size="22px" color="primary" />
                <h2 class="section-title q-my-none">
                  4. Uso de Terceros y Transmisión de Datos
                </h2>
              </div>

              <q-list dense separator class="rounded-borders bg-grey-1 q-pa-xs">
                <q-item class="q-py-sm">
                  <q-item-section avatar top>
                    <q-icon name="sym_o_mark_email_read" color="primary" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-weight-bold text-grey-10">
                      Intermediario en el envío de denuncias (FormSubmit)
                    </q-item-label>
                    <q-item-label caption class="text-grey-8 text-body2 q-mt-xs">
                      Para procesar y remitir los reportes del formulario junto
                      con sus archivos adjuntos hacia el buzón institucional
                      correspondiente, el canal de denuncias utiliza
                      <strong>FormSubmit</strong> como servicio intermediario de
                      transmisión. Al enviar una denuncia, los datos ingresados
                      transitan a través de dicha plataforma bajo sus protocolos
                      técnicos de envío.
                    </q-item-label>
                  </q-item-section>
                </q-item>

                <q-item class="q-py-sm">
                  <q-item-section avatar top>
                    <q-icon name="sym_o_share" color="primary" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-weight-bold text-grey-10">
                      Feed de redes sociales (Facebook e Instagram)
                    </q-item-label>
                    <q-item-label caption class="text-grey-8 text-body2 q-mt-xs">
                      El portal integra una sección informativa que muestra
                      publicaciones oficiales de las redes sociales de la
                      Municipalidad. Al seleccionar una publicación, el usuario
                      es redirigido a la plataforma respectiva (Facebook o
                      Instagram), quedando sujeto a las políticas de privacidad y
                      condiciones de uso propias de dichas plataformas externas.
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </section>

            <q-separator />

            <!-- 5. Conservación y confidencialidad -->
            <section class="legal-section">
              <div class="section-header row items-center q-gutter-x-sm q-mb-sm">
                <q-icon name="sym_o_lock" size="22px" color="primary" />
                <h2 class="section-title q-my-none">
                  5. Conservación y Confidencialidad
                </h2>
              </div>
              <p class="legal-text">
                Todos los reportes y evidencias recibidos a través del canal de
                denuncias se resguardan bajo estricta confidencialidad y
                únicamente son accesibles para el personal debidamente
                autorizado encargado de su revisión, análisis y seguimiento
                institucional.
              </p>
            </section>
          </div>

          <!-- Pie informativo -->
          <div class="legal-footer row items-center justify-between q-mt-xl q-pt-md">
            <span class="text-caption text-grey-6">
              Última actualización: Noviembre 2026
            </span>
            <q-btn
              outline
              rounded
              no-caps
              color="primary"
              icon="sym_o_gavel"
              label="Ver Términos de Uso"
              :to="{ name: 'terminos_uso' }"
            />
          </div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
defineOptions({
  name: 'AvisoPrivacidadPage',
})
</script>

<style lang="scss" scoped>
.legal-card {
  max-width: 900px;
  margin: 0 auto;
  border-radius: 20px;
  box-shadow: 0 20px 40px -15px rgba(11, 37, 89, 0.16);
}

.highlight-banner {
  background: rgba(var(--q-primary-rgb, 25, 118, 210), 0.06);
  border-left: 4px solid var(--q-primary);
}

.banner-icon-badge {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(var(--q-primary-rgb, 25, 118, 210), 0.12);
}

.section-title {
  font-size: 1.12rem;
  font-weight: 700;
  color: #1e293b;
}

.legal-text {
  font-size: 0.96rem;
  line-height: 1.65;
  color: #334155;
}

.sub-box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
}

.legal-footer {
  border-top: 1px solid #e2e8f0;
}
</style>
