<template>
  <div id="open-modal-component"
    class="tw-bg-emerald-400 tw-rounded-md tw-text-base tw-p-1 tw-pl-4 tw-pr-4 tw-text-white tw-shadow-md tw-cursor-pointer hover:tw-bg-emerald-600">

    <svg class="tw-w-4 tw-h-4 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>
  </div>


  <ion-modal class="modal-component" ref="modal" trigger="open-modal-component">
    <IonPage>

      <ion-header>
        <ion-toolbar class="toolbar-component">
          <ion-title>Crea un producto</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="dismiss()"><svg class="tw-w-5 tw-h-5 tw-fill-white">
        <use xlink:href="/sprite.svg#icon-close"></use>
      </svg></ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content class="modal-content">
        <!-- <div class="tw-p-4">
          <p>Contenido del modal</p>
        </div> -->

        <div class="tw-flex tw-flex-col tw-gap-1 tw-justify-center tw-w-full tw-p-4">
          <label for="nombre">Nombre</label>
          <input v-model="nombre" class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-outline-1 tw-rounded-md tw-p-3 tw-border" required type="text"
            placeholder="Añade un nombre">
          <label for="nombre">Precio</label>
          <input v-model="precio" class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-rounded-md tw-p-3 tw-border" required type="number"
            placeholder="Añade un precio al producto">
          <label for="nombre">Stock (opcional)</label>
          <input v-model="stock" class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-rounded-md tw-p-3 tw-border" required type="number"
            placeholder="Añade la cantidad de producto">
          <label for="nombre">Descripcion del producto (opcional)</label>
          <textarea class="tw-bg-transparent tw-border tw-rounded-md tw-p-3 tw-my-2" placeholder="Añade una descripcion"></textarea>
          <button @click="guardarProducto()"
            class="tw-bg-emerald-400 tw-text-white tw-w-full tw-my-4 tw-p-2 tw-font-bold tw-rounded-md">Confirmar</button>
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
let rescatarUltimoProducto = "";

async function guardarProducto (){
   if( (nombre.value == undefined || nombre.value == '') || (precio.value == undefined || precio.value < 0 || precio.value == 0) ){
    await errorToast('top');
    return;
  } 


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

  rescatarUltimoProducto = nombre.value;
  nombre.value = "";
  precio.value = "";
  stock.value = "";

  listarProductos()
  await presentToast('top');
  dismiss();
};

const presentToast = async (position: 'top' | 'middle' | 'bottom') => {
  const toast = await toastController.create({
    message: `¡Producto "${rescatarUltimoProducto}" creado con exito!`,
    duration: 3000,
    position: position,
    cssClass: 'successful-toast'

  })

  await toast.present();
}

const errorToast = async (position: 'top' | 'middle' | 'bottom') => {
  let textMessage = '';
     if( (nombre.value == undefined || precio.value == undefined) ){
      textMessage = 'nombre y precio';
  } 

  const toast = await toastController.create({
    message: `¡Verifica que los campos ${textMessage} hayan sido llenados!`,
    duration: 3000,
    position: position,
    cssClass: 'warning-toast'
    
  })

  await toast.present();
}
</script>

<style></style>