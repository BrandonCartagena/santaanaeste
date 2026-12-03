<template>
  <q-page class="q-pa-md q-pa-lg-xl bg-patron-ondas">
    <div class="container">
      <!-- Encabezado de página -->
      <div class="q-mb-xl">
        <div class="row items-center q-gutter-x-md">
          <h1 class="text-h3 text-weight-bold q-my-none text-white">
            Términos de Uso
          </h1>
          <q-icon color="white" size="48px" name="sym_o_gavel" />
        </div>
        <p class="text-subtitle1 text-grey-3 q-mt-sm q-mb-none">
          Municipalidad de Santa Ana Este · Condiciones de acceso y uso del portal
        </p>
      </div>

      <!-- Tarjeta principal -->
      <q-card class="custom-card legal-card">
        <q-card-section class="q-pa-lg q-pa-md-xl">
          <!-- Resumen destacado -->
          <q-banner rounded class="highlight-banner q-mb-xl">
            <template #avatar>
              <div class="banner-icon-badge row flex-center">
                <q-icon name="sym_o_account_balance" size="24px" color="primary" />
              </div>
            </template>
            <div class="text-weight-bold text-primary q-mb-xs">
              Propósito del Portal Ciudadano
            </div>
            <div class="text-body2 text-grey-9">
              Al acceder y navegar por este sitio web, aceptas las presentes
              condiciones diseñadas para orientar el uso adecuado de la
              información municipal y del canal de denuncias.
            </div>
          </q-banner>

          <div class="q-gutter-y-lg">
            <!-- 1. Naturaleza y alcance del portal -->
            <section class="legal-section">
              <div class="section-header row items-center q-gutter-x-sm q-mb-sm">
                <q-icon name="sym_o_description" size="22px" color="primary" />
                <h2 class="section-title q-my-none">
                  1. Naturaleza y Propósito del Portal
                </h2>
              </div>
              <p class="legal-text">
                Este portal tiene una finalidad estrictamente informativa y de
                servicio ciudadano: brindar a la población una referencia clara y
                accesible sobre los requisitos necesarios para gestionar los
                distintos trámites y servicios de la
                <strong>Municipalidad de Santa Ana Este</strong>, así como
                poner a disposición un canal de denuncias seguro que contribuya
                a fortalecer la transparencia y la integridad institucional.
              </p>
            </section>

            <q-separator />

            <!-- 2. Carácter referencial de los trámites -->
            <section class="legal-section">
              <div class="section-header row items-center q-gutter-x-sm q-mb-sm">
                <q-icon name="sym_o_fact_check" size="22px" color="primary" />
                <h2 class="section-title q-my-none">
                  2. Información de Trámites y Requisitos
                </h2>
              </div>
              <p class="legal-text">
                Los requisitos, descripciones y orientaciones publicados en las
                distintas secciones (como Registro Civil, Cementerio y demás
                dependencias) sirven como guía de referencia previa para el
                ciudadano. Aunque se procura mantenerlos actualizados, pueden
                estar sujetos a ajustes derivados de ordenanzas municipales,
                disposiciones legales o particularidades de cada distrito. En
                caso de duda o requerimiento adicional en ventanilla, prevalecerá
                la información oficial confirmada por el personal o supervisor
                del área correspondiente.
              </p>
            </section>

            <q-separator />

            <!-- 3. Uso adecuado del canal de denuncias -->
            <section class="legal-section">
              <div class="section-header row items-center q-gutter-x-sm q-mb-sm">
                <q-icon name="sym_o_report" size="22px" color="primary" />
                <h2 class="section-title q-my-none">
                  3. Uso Responsable del Canal de Denuncias
                </h2>
              </div>
              <p class="legal-text q-mb-sm">
                El canal de denuncias está habilitado exclusivamente para
                reportar hechos reales o sospechas fundadas sobre posibles actos
                de corrupción, soborno o irregularidades en la gestión pública
                local. Al utilizarlo, el usuario se compromete a:
              </p>
              <q-list dense class="q-pl-sm">
                <q-item class="q-px-none">
                  <q-item-section avatar style="min-width: 32px">
                    <q-icon name="sym_o_check_circle" size="18px" color="primary" />
                  </q-item-section>
                  <q-item-section class="legal-text">
                    Actuar de buena fe y proporcionar descripciones veraces y
                    objetivas de los hechos.
                  </q-item-section>
                </q-item>
                <q-item class="q-px-none">
                  <q-item-section avatar style="min-width: 32px">
                    <q-icon name="sym_o_check_circle" size="18px" color="primary" />
                  </q-item-section>
                  <q-item-section class="legal-text">
                    No utilizar el formulario para enviar reportes falsos,
                    difamatorios, spam o contenido ajeno a su propósito.
                  </q-item-section>
                </q-item>
                <q-item class="q-px-none">
                  <q-item-section avatar style="min-width: 32px">
                    <q-icon name="sym_o_check_circle" size="18px" color="primary" />
                  </q-item-section>
                  <q-item-section class="legal-text">
                    Comprender que el envío de una denuncia por este medio inicia
                    una revisión administrativa interna y no sustituye una
                    denuncia formal ante autoridades judiciales cuando
                    corresponda.
                  </q-item-section>
                </q-item>
              </q-list>
            </section>

            <q-separator />

            <!-- 4. Enlaces externos y redes sociales -->
            <section class="legal-section">
              <div class="section-header row items-center q-gutter-x-sm q-mb-sm">
                <q-icon name="sym_o_open_in_new" size="22px" color="primary" />
                <h2 class="section-title q-my-none">
                  4. Enlaces Externos y Redes Sociales
                </h2>
              </div>
              <p class="legal-text">
                El portal muestra publicaciones provenientes de las cuentas
                oficiales en Facebook e Instagram y redirige hacia dichas
                plataformas para su visualización completa. La Municipalidad no
                controla la disponibilidad técnica ni las condiciones de uso de
                sitios de terceros, los cuales se rigen por sus propias normas y
                políticas.
              </p>
            </section>

            <q-separator />

            <!-- 5. Propiedad intelectual y disponibilidad -->
            <section class="legal-section">
              <div class="section-header row items-center q-gutter-x-sm q-mb-sm">
                <q-icon name="sym_o_copyright" size="22px" color="primary" />
                <h2 class="section-title q-my-none">
                  5. Propiedad Intelectual y Modificaciones
                </h2>
              </div>
              <p class="legal-text">
                Los textos, logotipos, elementos gráficos y estructura del sitio
                pertenecen a la Municipalidad de Santa Ana Este y se ponen a
                disposición únicamente para consulta ciudadana. El portal se
                ofrece sujeto a disponibilidad técnica y mantenimientos
                programados, reservándose la administración el derecho de
                actualizar estos Términos de Uso cuando sea necesario.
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
              icon="sym_o_shield_lock"
              label="Ver Aviso de Privacidad"
              :to="{ name: 'aviso_privacidad' }"
            />
          </div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
defineOptions({
  name: 'TerminosUsoPage',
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

.legal-footer {
  border-top: 1px solid #e2e8f0;
}
</style>
