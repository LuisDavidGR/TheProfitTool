<template>
  <div id="open-modal-material"
    class="tw-bg-blue-400 tw-rounded-md tw-text-base tw-p-1 tw-pl-4 tw-pr-4 tw-text-white tw-shadow-md tw-cursor-pointer hover:tw-bg-green-500">

    <svg class="tw-w-4 tw-h-4 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>
  </div>


  <ion-modal class="modal-producto" ref="modal" trigger="open-modal-material">
    <!-- ion-page como raíz del modal -->
    <IonPage>

      <ion-header>
        <ion-toolbar class="toolbar-producto">
          <ion-title>Registra materia</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="dismiss()">X</ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>

      <ion-content class="modal-content">


        <div class="tw-flex tw-flex-col tw-gap-1 tw-justify-center tw-w-full tw-p-4">
        <label for="">Nombre</label>
          <input v-model="nombre" class="tw-w-full tw-my-2 tw-bg-white tw-text-black" required type="text" placeholder="Leche">
        <label for="">Costo</label>
          <input v-model="costo" class="tw-w-full tw-my-2 tw-bg-white tw-text-black" required type="number" placeholder="20">
        <label for="">Descripcion</label>
          <textarea  v-model="descripcion"  class="tw-w-full tw-my-2 tw-bg-white tw-text-black"  placeholder="Añade una descripcion" ></textarea>

        <button @click="confirmar(), presentToast('top')" class="tw-bg-green-500 tw-text-white tw-p-1 tw-rounded-md ">Confirmar</button>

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


async function confirmar (){
/*   materiaService.ingresarMateria(nombre.value, costo.value, descripcion.value
  ) */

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

  nombre.value = "";
  costo.value = "";
  descripcion.value = "";

  await procesar()

  dismiss()
};

const presentToast = async (position: 'top' | 'middle' | 'bottom') => {
  const toast = await toastController.create({
    message: '¡Materia creado con exito!',
    duration: 3000,
    position: position,
  })

  await toast.present();
}




</script>
