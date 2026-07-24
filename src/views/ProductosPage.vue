<template>
  <ion-page>
    <ion-header>
      <ion-toolbar class="tw-bg-slate-300">
        <ion-title>Productos</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="background-content">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Productos</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="tw-p-4 tw-text-white">
        <p>Proximamente...</p>
      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
</script>

<style scoped>
.background-content {
  --background: #333;
}
</style>
