<template>
  <div id="open-modal-producto"
    class="tw-bg-green-400 tw-rounded-md tw-text-base tw-p-1 tw-pl-4 tw-pr-4 tw-text-white tw-shadow-md tw-cursor-pointer hover:tw-bg-green-500">

    <svg class="tw-w-4 tw-h-4 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>
  </div>


  <ion-modal class="modal-producto" ref="modal" trigger="open-modal-producto">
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
        <!-- <div class="tw-p-4">
          <p>Contenido del modal</p>
        </div> -->

        <div class="tw-flex tw-flex-col tw-gap-1 tw-justify-center tw-w-full tw-p-4">
          <label for="nombre">Nombre</label>
          <input v-model="nombre" class="tw-w-fyll tw-my-2 tw-bg-white tw-text-black tw-outline-1" required type="text"
            placeholder="Hielito de coco">
          <label for="nombre">Precio</label>
          <input v-model="precio" class="tw-w-full tw-my-2 tw-bg-white tw-text-black" required type="number"
            placeholder="20">
          <label for="nombre">Stock</label>
          <input v-model="stock" class="tw-w-full tw-my-2 tw-bg-white tw-text-black" required type="number"
            placeholder="3">
          <label for="nombre">Descripcion del producto</label>
          <textarea class="tw-bg-transparent  tw-my-2" placeholder="Añade una descripcion"></textarea>
          <button @click="guardarProducto(), presentToast('top')"
            class="tw-bg-green-500 tw-text-white tw-w-full tw-mt-3 tw-p-1 tw-rounded-md">Confirmar</button>
        </div>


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
  IonPage,
  toastController
} from '@ionic/vue';
import { ref } from 'vue';
import { /* productoService, */ productoServiceDB } from '@/services/productoService';
import { Producto } from '@/models/types';

const modal = ref();
const dismiss = () => modal.value.$el.dismiss();

const nombre = ref();
const precio = ref();
const stock = ref();

async function guardarProducto (){
  // productoService.ingresarProducto(nombre.value, precio.value, stock.value)


  const enviarProductoDatos = {
     nombre: nombre.value, precio: precio.value, stock: stock.value
  }
  await productoServiceDB.ingresarProducto(enviarProductoDatos);

  async function listarProductos() {
    const productos = await productoServiceDB.obtenerTodos()
    for (const producto of productos) {
      console.log(producto.nombre);
    }
  }

  nombre.value = "";
  precio.value = "";
  stock.value = "";

  listarProductos()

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

<style></style>