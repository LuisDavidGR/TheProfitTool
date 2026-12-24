<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Utilidades</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="background-content">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Utilidades</ion-title>
        </ion-toolbar>
      </ion-header>
<!-- @utilidad-creada="cargarUtilidades" -->
      <AddItemSection tipo="utilidad" @utilidad-creada="recargarUtilidades" ></AddItemSection>
<FiltroPorFecha @cambio-fecha="rango = $event"/>
      <ContainerUtilidades :rango="rango" ref="containerUtilidades"></ContainerUtilidades>

      







    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import AddItemSection from '@/components/AddItemSection.vue';
import ContainerUtilidades from '@/components/ContainerUtilidades.vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
import FiltroPorFecha from '@/components/buttons/FiltroPorFecha.vue';

import { ref, toRef } from 'vue';
import { hacerGruposVentas } from '@/composables/ventas/obtenerAgrupacion';

const containerUtilidades = ref();
const rango = ref<any>({});
const recargarUtilidades = () => containerUtilidades.value?.recargar();


/* const props = defineProps<{rango : any}>();
const {datos, cargando, error, recargar} = hacerGruposVentas(toRef(props, 'rango'), 'utilidad'); */

/* const cargarUtilidades = () => {
  containerUtilidades.value?.cargarUtilidades()
} */
</script>

<style>
.background-content {
  --background: #b8e6fe;
}
</style>