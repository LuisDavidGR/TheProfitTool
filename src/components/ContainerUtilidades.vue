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
          <span class="tw-font-semibold">UTILIDAD #{{ utilidad.id }}</span>
          <br />
          <span>
            Margen: {{ formatearMargen(utilidad.margen) }}% Utilidad: {{ utilidad.utilidad }}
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
        <span class="card-date tw-text-2xl tw-mb-1 tw-text-center">
          Fecha de creación: {{ utilidadSeleccionado.fechaCreacion }}
        </span>

        <span class="card-date tw-text-xl tw-mb-4 tw-text-center">
          Rango calculado desde el {{ utilidadSeleccionado.fechaInicio }}  al {{ utilidadSeleccionado.fechaFin }} 
        </span>

        <span class="card-element-name tw-text-xl">Números de referencia de las ventas:</span>
        <ul>
          <div class="card-element-name" v-if="idsVentas.length == 0">
            (Sin ventas anidadas)
          </div>
          <li class="tw-text- tw-font-semibold" v-for="venta in idsVentas">
            <span class="card-quantities  tw-text-lg tw-font-extralight"> #{{ venta }} </span>
          </li>
        </ul>

        <span class="card-element-name tw-text-xl">Números de referencia de las compras: </span>
        <ul>
          <div class="card-element-name" v-if="idsCompras.length == 0">
            (Sin compras anidadas)
          </div>
          <li class="tw-text-lg  tw-font-semibold" v-for="compra in idsCompras">
            <span class="card-quantities  tw-text-lg tw-font-extralight"> #{{ compra }} </span>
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
const {datos, cargando, error, recargar} = hacerGruposVentas(toRef(props, 'rango'), 'utilidad', null);
/* 
async function cargarUtilidades() {
  utilidades.value = await utilidadServiceDB.obtenerTodasLasUtilidades();
} */

function formatearMargen(margen: unknown) {
  const valor = Number.parseFloat(String(margen ?? ''));
  return Number.isFinite(valor) ? valor.toFixed(2) : '0.00';
}

function abrirDetalle(utilidad: any) {
  utilidadSeleccionado.value = utilidad;
  idsVentas = JSON.parse(utilidadSeleccionado.value.venta);
  idsCompras = JSON.parse(utilidadSeleccionado.value.compra);
  verDetalle.value = true;
}

  defineExpose({ recargar });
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
