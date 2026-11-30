<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Utilidades</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Utilidades</ion-title>
        </ion-toolbar>
      </ion-header>

      <AddItemSection tipo="utilidad" @utilidad-creada="cargarUtilidades"></AddItemSection>
<FiltroPorFecha/>
      <ContainerUtilidades ref="containerUtilidades"></ContainerUtilidades>

      







    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import AddItemSection from '@/components/AddItemSection.vue';
import ContainerUtilidades from '@/components/ContainerUtilidades.vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
import FiltroPorFecha from '@/components/buttons/FiltroPorFecha.vue';

import { ref } from 'vue';

const containerUtilidades = ref();

const cargarUtilidades = () => {
  containerUtilidades.value?.cargarUtilidades()
}
</script>
