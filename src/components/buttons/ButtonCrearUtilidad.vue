<template>
  <div id="open-modal-utilidad"
    class="tw-bg-orange-400 tw-rounded-md tw-text-base tw-p-1 tw-pl-4 tw-pr-4 tw-text-white tw-shadow-md tw-cursor-pointer hover:tw-bg-orange-500">
    <svg class="tw-w-4 tw-h-4 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>



    <ion-modal class="modal-producto" ref="modal" trigger="open-modal-utilidad">
      <IonPage>

        <ion-header>
          <ion-toolbar class="toolbar-producto">
            <ion-title>Crear una utilidad</ion-title>
            <ion-buttons slot="end">
              <ion-button @click="dismiss()">X</ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>
        <ion-content class="modal-content">


          <div class="tw-p-4 tw-flex tw-flex-col tw-gap-1 tw-justify-center tw-w-full">

            <label for="fecha-inicio">Fecha inicio</label>
            <input class="tw-bg-transparent" type="date" name="fecha-inicio" id="fecha-inicio" v-model="fechaInicio">

            <label for="fecha-fin">Fecha fin</label>
            <input class="tw-bg-transparent" type="date" name="fecha-fin" id="fecha-fin" v-model="fechaFin">


            <label for="total-ventas">Total de ventas</label>
            <input class="tw-bg-transparent" type="text" name="total-ventas" id="total-ventas" readonly v-model="totalVentas" placeholder="El total se mostrará una vez se calcule">

            <label for="total-compras">Total de compras</label>
            <input class="tw-bg-transparent" type="text" name="total-compras" id="total-compras" readonly v-model="totalCompras" placeholder="El total se mostrará una vez se calcule">

            <label for="utilidad">Utilidad</label>
            <input class="tw-bg-transparent" type="text" name="utilidad" id="utilidad" readonly v-model="utilidad" placeholder="La utilidad se mostrará una vez se calcule">


            <label for="margen">Margen</label>
            <input class="tw-bg-transparent" type="text" name="margen" id="margen" readonly v-model="margen" placeholder="El margen se mostrará una vez se calcule">
               <button @click="calcularUtilidad()"
            class="tw-bg-green-500 tw-mt-3 tw-text-white tw-p-1 tw-rounded-md">Calcular</button>

          <button id="confirmarBoton" @click="crearUtilidad()"
            class="tw-bg-green-500 tw-text-white tw-p-1 tw-rounded-md">Confirmar</button>

          </div>
       
        </ion-content>
      </IonPage>
    </ion-modal>
  </div>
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
import { utilidadService } from '@/services/utilidadService';
import { compraServices } from '@/services/compraService';
import { ventaServices } from '@/services/ventaService';

const modal = ref();
const dismiss = () => modal.value.$el.dismiss();

const emit = defineEmits<{ 'utilidad-creada': [] }>()


const ventasDisponibles = ref<any[]>([]);
const comprasDisponibles = ref<any[]>([]);

const fechaInicio = ref();

const fechaFin = ref();
const utilidad = ref();
const margen = ref();


(async function cargarVentas() {
  ventasDisponibles.value = await ventaServices.obtenerTodosVentas()
})();

(async function cargarCompra() {
  comprasDisponibles.value = await compraServices.obtenerTodosCompra()
})();


const totalVentas = ref();
const totalCompras = ref();

const calcularUtilidad = () => {
  const ventasEnRango = ventasDisponibles.value.filter(v => v.fecha >= fechaInicio.value && v.fecha <= fechaFin.value)

  const comprasEnRango = comprasDisponibles.value.filter(c => c.fecha >= fechaInicio.value && c.fecha <= fechaFin.value)

  totalVentas.value = ventasEnRango.reduce((suma, v) => suma + v.total, 0)
  totalCompras.value = comprasEnRango.reduce((suma, c) => suma + c.total, 0)

  const utilidadCalc = totalVentas.value - totalCompras.value
  const margenCalc = totalVentas.value > 0 ? (utilidadCalc / totalVentas.value) * 100 : 0


  utilidad.value = utilidadCalc
  margen.value = margenCalc
}




async function crearUtilidad(): Promise<void> {

  if (totalVentas.value == undefined && totalCompras.value == undefined && margen.value == undefined && utilidad.value == undefined) {
    errorToast('top')

  } else {

    if (totalVentas.value == 0 && totalCompras.value == 0 && margen.value == 0 && utilidad.value == 0) {
    calculaToast('top')



    } else {
      const fechaActual = new Date();

      const fechaFormateada: string = `${fechaActual.getFullYear()}-${fechaActual.getMonth() + 1}-${fechaActual.getDate()}`;
      const horaFormateada: string = `${fechaActual.getHours()}:${fechaActual.getMinutes()}`;

      await utilidadService.ingresarUtilidad(
        fechaInicio.value,
        fechaFin.value,
        totalVentas.value,
        totalCompras.value,
        utilidad.value,
        margen.value,
        fechaFormateada,
        horaFormateada

      )
      presentToast('top')

      emit('utilidad-creada')
      dismiss()
    }

  }

}

const presentToast = async (position: 'top' | 'middle' | 'bottom') => {
  const toast = await toastController.create({
    message: 'Utilidad creado con exito!',
    duration: 3000,
    position: position,
  })

  await toast.present();
}

const errorToast = async (position: 'top' | 'middle' | 'bottom') => {
  const toast = await toastController.create({
    message: 'Error!',
    duration: 3000,
    position: position,
  })

  await toast.present();
}


const calculaToast = async (position: 'top' | 'middle' | 'bottom') => {
  const toast = await toastController.create({
    message: 'Todos son 0!',
    duration: 3000,
    position: position,
  })

  await toast.present();
}



</script>