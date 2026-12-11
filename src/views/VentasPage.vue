<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>¡Bienvenido! LuisDgr</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="background-content">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Ventas</ion-title>
        </ion-toolbar>
      </ion-header>

      <AddItemSection tipo="producto"/>
      <FiltroPorFecha @cambio-fecha="rango = $event"/>
      <ContainerVentas :rango="rango"/>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
import AddItemSection from '@/components/AddItemSection.vue';
import ContainerVentas from '@/components/ContainerVentas.vue';
import FiltroPorFecha from '@/components/buttons/FiltroPorFecha.vue';
import { ref } from 'vue';
const rango = ref<any>({});


</script>

<style scoped>

.background-content {
  --background: #b8e6fe;
}

  ion-modal {
    --height: 50%;
    --border-radius: 16px;
    --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  }

  ion-modal::part(backdrop) {
    background: rgba(209, 213, 219);
    opacity: 1;
  }

  ion-modal ion-toolbar {
    --background: rgb(14 116 144);
    --color: white;
  }
</style>
