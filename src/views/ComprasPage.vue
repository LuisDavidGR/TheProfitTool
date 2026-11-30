<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="tw-bg-slate-300">
        <ion-title>Compras</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="background-content">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Compras</ion-title>
        </ion-toolbar>
      </ion-header>

      <AddItemSection tipo="material" />
      <FiltroPorFecha/>
      <ContainerCompras />

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
import AddItemSection from '@/components/AddItemSection.vue';
import ContainerCompras from '@/components/ContainerCompras.vue';
import FiltroPorFecha from '@/components/buttons/FiltroPorFecha.vue';
</script>

<style scoped>
.background-content {
  --background: #333;
}
</style>
