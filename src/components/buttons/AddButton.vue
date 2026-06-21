<template>
  <div id="open-modal"
    class="tw-bg-green-400 tw-rounded-md tw-text-base tw-p-1 tw-pl-4 tw-pr-4 tw-text-white tw-shadow-md tw-cursor-pointer hover:tw-bg-green-500">

    <svg class="tw-w-4 tw-h-4 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>
  </div>


  <ion-modal class="modal-producto" ref="modal" trigger="open-modal">
    <!-- ion-page como raíz del modal -->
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

        <button @click="confirmar(), presentToast('top')" class="tw-bg-green-500 tw-text-white tw-p-1 tw-rounded-md ">Confirmar</button>
      </ion-content>
    </IonPage>
  </ion-modal>

</template>

<script setup lang="ts">
import {
  IonButtons,
  IonButton,
  IonModal,
  IonHeader,
  IonContent,
  IonToolbar,
  IonTitle,
  IonItem,
  IonList,
  IonAvatar,
  IonImg,
  IonLabel,
  IonPage,
  toastController
} from '@ionic/vue';
import { ref } from 'vue';
import { productoService } from '@/services/productoServices';
import { vacio } from '@/services/productoServices';
const modal = ref();
const dismiss = () => modal.value.$el.dismiss();

const nombre = ref();
const precio = ref();
const stock = ref();

// nombre: string, precio: number, stock: number

const confirmar = (): void => {
  productoService.ingresarProducto(nombre.value, precio.value, stock.value
  )

  // vacio()

  async function procesar() {
    const recorrer = await productoService.obtenerTodos()
    for (const producto of recorrer) {
      console.log(producto.nombre);
    }
  }

  nombre.value = "";
  precio.value = "";
  stock.value = "";

  procesar()

  dismiss()
};

const presentToast = async (position: 'top' | 'middle' | 'bottom') => {
  const toast = await toastController.create({
    message: '¡Producto creado con exito!',
    duration: 3000,
    position: position,
  })

  await toast.present();
}




</script>
