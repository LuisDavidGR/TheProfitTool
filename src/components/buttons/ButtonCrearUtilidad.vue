<template>
  <div id="open-modal"
    class="tw-bg-orange-400 tw-rounded-md tw-text-base tw-p-1 tw-pl-4 tw-pr-4 tw-text-white tw-shadow-md tw-cursor-pointer hover:tw-bg-orange-500">
    <svg class="tw-w-4 tw-h-4 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>



  <ion-modal class="modal-producto" ref="modal" trigger="open-modal">
    <IonPage>

      <ion-header>
        <ion-toolbar class="toolbar-producto">
          <ion-title>Crea un producto</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="dismiss()">X</ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content class="modal-content">
        <div class="tw-p-4">
          <p>Contenido del modal</p>
        </div>

        <div class="tw-flex tw-flex-col tw-gap-1 tw-justify-center tw-w-full">
          <input v-model="nombre" class="tw-w-3/4 tw-m-2 tw-bg-white tw-text-black" required type="text" placeholder="Nombre">
          <input v-model="precio" class="tw-w-3/4 tw-m-2 tw-bg-white tw-text-black" required type="number" placeholder="Precio">
          <input v-model="stock" class="tw-w-3/4 tw-m-2 tw-bg-white tw-text-black" required type="number" placeholder="Stock">
          <textarea></textarea>
        </div>

        <button @click="guardarProducto(), presentToast('top')" class="tw-bg-green-500 tw-text-white tw-p-1 tw-rounded-md">Confirmar</button>
      </ion-content>
    </IonPage>
  </ion-modal>
</div>
</template>

<script setup ="ts">
import {
  IonButtons,
  IonButton,
  IonModal,
  IonHeader,
  IonContent,
  IonToolbar,
  IonTitle,
  IonPage,
  toastController
} from '@ionic/vue';
import { ref } from 'vue';
import { productoService } from '@/services/productoService';


</script>