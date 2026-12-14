<template>
  <div id="open-modal-material"
    class="tw-bg-emerald-400 tw-rounded-md tw-text-base tw-p-1 tw-pl-4 tw-pr-4 tw-text-white tw-shadow-md tw-cursor-pointer hover:tw-bg-emerald-600">

    <svg class="tw-w-4 tw-h-4 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>
  </div>


  <ion-modal class="modal-component" ref="modal" trigger="open-modal-material">
    <!-- ion-page como raíz del modal -->
    <IonPage>

      <ion-header>
        <ion-toolbar class="toolbar-component">
          <ion-title>Registra materia</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="dismiss()"><svg class="tw-w-5 tw-h-5 tw-fill-white">
        <use xlink:href="/sprite.svg#icon-close"></use>
      </svg></ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>

      <ion-content class="modal-content">


        <div class="tw-flex tw-flex-col tw-gap-1 tw-justify-center tw-w-full tw-p-4">
        <label for="">Nombre</label>
          <input v-model="nombre" class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-rounded-md tw-p-3 tw-border requiredField" required type="text" placeholder="Añade un nombre a la materia">
        <label for="">Costo</label>
          <input v-model="costo" class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-rounded-md tw-p-3 tw-border requiredField" required type="number" placeholder="Añade un costo a la materia">
        <label for="">Descripcion (opcional)</label>
          <textarea  v-model="descripcion"  class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-border tw-rounded-md tw-p-3  "  placeholder="Añade una descripcion" ></textarea>

        <button @click="confirmar()" class="tw-bg-emerald-400 tw-my-3 tw-text-white tw-p-2 tw-rounded-md tw-font-bold">Confirmar</button>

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
  IonItem,
  IonList,
  IonAvatar,
  IonImg,
  IonLabel,
  IonPage,
  toastController
} from '@ionic/vue';
import { ref } from 'vue';
import { /* materiaService, */ materiaServiceDB } from '@/services/materiaService';
// import { logProductos } from '@/services/productoService';
import { Materia } from '@/models/types';
const modal = ref();
const dismiss = () => modal.value.$el.dismiss();

const nombre = ref();
const costo = ref();
const descripcion = ref();

let temporalName = "";

async function confirmar (){

  if((nombre.value == undefined || nombre.value == '') || (costo.value == undefined || costo.value < 0 || costo.value == 0)){
    await errorToast('top');
    return;
  }

  const enviarMaterialDatos = {
   nombre: nombre.value, costo: costo.value, descripcion: descripcion.value
  }

  await materiaServiceDB.ingresarMateria(enviarMaterialDatos)

  async function procesar() {
    const recorrer = await materiaServiceDB.obtenerTodos()
    for (const materia of recorrer) {
      console.log(materia.nombre);
    }
  }

  temporalName = nombre.value;
  nombre.value = "";
  costo.value = "";
  descripcion.value = "";

  await procesar()
  await presentToast('top');
  dismiss()
};

const presentToast = async (position: 'top' | 'middle' | 'bottom') => {
  const toast = await toastController.create({
    message: `¡Materia "${temporalName}" creado con exito!`,
    duration: 3000,
    position: position,
    cssClass: 'successful-toast'
  })

  await toast.present();
}

const errorToast = async (position: 'top' | 'middle' | 'bottom') => {
  
  let textMessage = '';
  if(nombre.value == undefined || costo.value == undefined) {
    textMessage = 'nombre y costo';
    let fields = document.querySelectorAll('requiredField');
    fields.forEach((element:any)=> element.classList.add('tw-border-2', 'tw-border-red-500') )

  }

  const toast = await toastController.create({
    message: `¡Verifica que los campos ${textMessage} no esten vacios!`,
    duration: 3000,
    position: position,
    cssClass: 'warning-toast'
  })

  await toast.present();
}


</script>
