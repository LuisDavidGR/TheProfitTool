<template>

  <ion-modal class="modal-component" ref="modal" trigger="open-modal">
    <IonPage>

      <ion-header>
        <ion-toolbar class="toolbar-component">
          <ion-title>Crea un producto</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="cancel">X</ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content class="modal-content">
        <div class="tw-p-4">
          <p>Contenido del modal</p>
        </div>

        <div class="tw-flex tw-flex-col tw-gap-1 tw-justify-center tw-w-full">
          <!-- <input v-model="nombre" class="tw-w-3/4 tw-m-2 tw-bg-white tw-text-black" required type="text" placeholder="Nombre">
          <input v-model="precio" class="tw-w-3/4 tw-m-2 tw-bg-white tw-text-black" required type="number" placeholder="Precio">
          <input v-model="stock" class="tw-w-3/4 tw-m-2 tw-bg-white tw-text-black" required type="number" placeholder="Stock">
          <textarea></textarea> -->

          <label for="fecha-inicio">Fecha inicio</label>
          <input type="date" name="fecha-inicio" id="fecha-inicio" v-model="fechaInicio">

          <label for="fecha-fin">Fecha fin</label>
          <input type="date" name="fecha-fin" id="fecha-fin">


          <label for="total-ventas">Total de ventas</label>
          <input type="text" name="total-ventas" id="total-ventas" readonly>

          <label for="total-compras">Total de compras</label>
          <input type="text" name="total-compras" id="total-compras" readonly>

          <label for="utilidad">Utilidad</label>
          <input type="text" name="utilidad" id="utilidad" readonly>


          <label for="margen">Margen</label>
          <input type="text" name="margen" id="margen" readonly>

        </div>

        <!-- <button @click="guardarProducto(), presentToast('top')" class="tw-bg-green-500 tw-text-white tw-p-1 tw-rounded-md">Confirmar</button> -->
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
  toastController,
   IonDatetime,
  IonDatetimeButton,
  IonPopover,

} from '@ionic/vue';
import { ref } from 'vue';
import { utilidadServiceDB } from '@/services/utilidadService';
import { compraServicesDB } from '@/services/compraService';
import { ventaServicesDB } from '@/services/ventaService';
import { modalController } from '@ionic/vue';

const modal = ref();

const dismiss = () => modal.value.$el.dismiss();
const cancel = () => modalController.dismiss(null, 'cancel');


const ventasDisponibles = ref<any[]>([]);
const comprasDisponibles = ref<any[]>([]);

const fechaInicio = ref();
console.log(fechaInicio);

const fechaFin = ref();
const utilidad = ref();
const margen = ref();
const todasVentas = ref();
const todasCompras = ref();

(async function cargarVentas() {
  ventasDisponibles.value = await ventaServicesDB.obtenerTodosLasVentas()
})();

(async function cargarCompra() {
  comprasDisponibles.value = await compraServicesDB.obtenerTodasLasCompras()
})();



const venta = ref();
const compra = ref();
const compraSeleccionada = ref();
const ventaSeleccionada = ref();


</script>