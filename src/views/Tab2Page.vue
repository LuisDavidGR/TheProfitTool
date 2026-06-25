<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="tw-bg-slate-300">
        <ion-title>Tab 2</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="background-content">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Tab 2</ion-title>
        </ion-toolbar>
      </ion-header>

      <ExploreContainer name="Tab 2 page" />

			<div>Agregar materia</div>
			<div>modal para agregar materia</div>
			<div>for para reccorer las listas</div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
import ExploreContainer from '@/components/ExploreContainer.vue';
</script>


<style scoped>
.background-content {
  --background: #2676d9;  /* equivalente a slate-300 de Tailwind */
}
</style>
