<template>
  <div class="tw-flex tw-flex-col tw-justify-center tw-items-center tw-w-full">
      <div class="tw-text-black tw-font-bold tw-w-5/6 tw-mb-2">
    
    <span class="tw-self-start">Historial de utilidades</span>
    </div>
    <div
      class="tw-gap-1 tw-bg-cyan-600 tw-w-5/6 tw-p-2 tw-rounded-md tw-mb-5 shadow-standard-bottom-hard"
    >
      <div
        @click="abrirDetalle(utilidad)"
        class="tw-text-black tw-mt-3 tw-bg-white tw-overflow-y-auto tw-min-h-12 tw-flex tw-rounded-lg tw-shadow-md tw-cursor-pointer"
        v-for="utilidad in datos"
        :key="utilidad.id"
      >
        <div class="tw-p-3">
          <span class="tw-font-semibold">Utilidad #{{ utilidad.id }}</span>
          <br />
          <span>
            Margen: {{ utilidad.margen.toFixed(2) }} Utilidad: {{ utilidad.utilidad }}
          </span>
        </div>

        <!--             <div class="tw-ml-auto">
            <UtilidadActionButtons></UtilidadActionButtons>
            </div> -->
      </div>
      
      <div v-if="datos.length == 0" class="tw-w-full tw-text-center tw-my-4">
        <span class="tw-font-semibold tw-text-white ">Sin historial de utilidades</span>
      </div>


    </div>
  </div>

  <ion-modal
    class="modal-component"
    :is-open="verDetalle"
    @did-dismiss="verDetalle = false"
  >
    <ion-header>
      <ion-toolbar class="toolbar-component">
        <ion-title> Detalle </ion-title>
        <ion-buttons slot="end">
          <ion-button @click="verDetalle = false"><svg class="tw-w-5 tw-h-5 tw-fill-white">
        <use xlink:href="/sprite.svg#icon-close"></use>
      </svg></ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="modal-content" v-if="utilidadSeleccionado">
      <div class="tw-p-4 tw-flex-col tw-flex tw-min-h-full">
        <span class="card-title tw-pt-3 tw-text-center"
          >Utilidad #{{ utilidadSeleccionado.id }}</span
        >
        <span class="tw-text-base tw-mb-1 tw-text-center">
          Fecha de creación: {{ utilidadSeleccionado.fechaCreacion }}
        </span>

        <span class="tw-text-base tw-mb-4 tw-text-center">
          Rango: de {{ utilidadSeleccionado.fechaInicio }}  al {{ utilidadSeleccionado.fechaFin }} 
        </span>

        <span class="tw-font-bold">Números de referencia de las ventas:</span>
        <ul>
          <div v-if="idsVentas.length == 0">
            Sin ventas anidadas
          </div>
          <li class="tw-text- tw-font-semibold" v-for="venta in idsVentas">
            <span class="tw-text-base tw-font-normal"> # {{ venta }} </span>
          </li>
        </ul>

        <span class="tw-font-bold tw-mt-2">Números de referencia de las compras: </span>
        <ul>
          <div v-if="idsCompras.length == 0">
            Sin compras anidadas
          </div>
          <li class="tw-text-lg  tw-font-semibold" v-for="compra in idsCompras">
            <span class="tw-text-base tw-font-normal"> # {{ compra }} </span>
          </li>
        </ul>
      </div>
    </ion-content>
  </ion-modal>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonContent,
  IonButton,
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
} from "@ionic/vue";
import { utilidadServiceDB } from "@/services/utilidadService";
import { ref, toRef } from "vue";
import UtilidadActionButtons from "./buttons/UtilidadActionButtons.vue";
import { hacerGruposVentas } from "@/composables/ventas/obtenerAgrupacion.js";
const verDetalle = ref(false);
const utilidadSeleccionado = ref<any | null>(null);

const utilidades = ref<any[]>([]);
let idsVentas: any = ref<any[]>([]);
let idsCompras: any = ref<any[]>([]);


const props = defineProps<{rango : any}>();
const {datos, cargando, error, recargar} = hacerGruposVentas(toRef(props, 'rango'), 'utilidad');
/* 
async function cargarUtilidades() {
  utilidades.value = await utilidadServiceDB.obtenerTodasLasUtilidades();
} */

function abrirDetalle(utilidad: any) {
  utilidadSeleccionado.value = utilidad;
  idsVentas = JSON.parse(utilidadSeleccionado.value.venta);
  idsCompras = JSON.parse(utilidadSeleccionado.value.compra);
  verDetalle.value = true;
}

// defineExpose({ cargarUtilidades });
// cargarUtilidades();
</script>

<style scoped>
.fecha-picker {
  display: block;
  width: 100%;
  color: inherit;
  text-align: center;
  padding: 0.5rem;
}

.fecha-picker::part(native) {
  width: 100%;
  min-height: 24px;
  padding: 0;
  background: transparent;
  color: inherit;
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  text-align: center;
}
</style>
