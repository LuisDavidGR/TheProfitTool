<style scoped>

</style>

<template>
  <div
    class="card tw-flex tw-flex-col tw-items-center tw-w-full tw-m-2 tw-rounded-md tw-bg-white tw-text-black tw-text-sm lg:tw-font-bold tw-h-56 tw-min-56 tw-max-h-56 tw-overflow-hidden tw-shadow-md tw-shadow-slate-200"
  >
    <div
      class="tw-flex tw-flex-1 tw-flex-col tw-items-center tw-justify-start tw-w-full tw-min-h-0 tw-overflow-y-auto tw-p-2 tw-text-black  tw-cursor-pointer tw-text-nowrap tw-overflow-x-hidden"
      @click="verDetalle = buscarDetalle(grupo.ventaId)"
    >
      <span class="tw-font-bold tw-pt-3">Venta #{{ grupo.ventaId }}</span>
      <span class="tw-text-[10px]">Fecha {{ grupo.fecha }} Hora {{ grupo.hora }}</span>

      <span>Última venta:</span>
      <span v-if="ultimoProducto">
        {{ ultimoProducto }}
        <!-- Cantidad: {{ ultimoProducto.cantidad }} -->
      </span>
      <span v-else>Sin productos</span>

      <!-- 			<ul>

				<li v-for="(item, index) in grupo.productos" :key="index">
					{{ item.nombre }}:
					<br>
					<span>cant. {{ item.cantidad }} - ${{ item.subtotal }}</span>
				</li>
			</ul>
			<span>Total de la venta: {{ grupo.venta.total }}</span>
 -->
    </div>

    <div class="tw-shrink-0 tw-w-full tw-text-center tw-pb-3 tw-my-1">
      <span class="tw-font-bold">Total de la venta: </span>${{ grupo.total }}
    </div>
    <VentaActionButtons
      class="tw-mt-auto tw-shrink-0"
      :venta="{ id: grupo.ventaId, total: grupo.total, notas: grupo.notas }"
      :productos="grupo.detalles"
      @venta-actualizada="emit('venta-actualizada')"
    />
  </div>

  <!-- Modal -->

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

    <ion-content class="modal-content">
      <div ref="htmlElement" class="tw-p-4 tw-flex-col tw-flex tw-min-h-full tw-bg-white">
        <span class="card-title  tw-pt-3 tw-text-center"
          >RECIBO DE LA VENTA #{{ grupo.ventaId }}</span
        >
        <span class="card-date tw-text-2xl tw-mb-4 tw-text-center">
          Generado: Fecha: {{ grupo.fecha }}. Hora: {{ grupo.hora }}</span
        >

        <ul>
          <li
            class="card-element-name tw-text-2xl tw-mb-2 tw-font-medium"
            v-for="(item, index) in grupo.detalles"
            :key="index"
          >
            {{ item.producto }}:
            <br />
            <span class="card-quantities  tw-text-lg tw-font-extralight"
              >Cantidad vendida: {{ item.cantidad }} Total: ${{ item.subtotal }}</span
            >
          </li>
        </ul>

        <span class="card-total tw-mt-auto tw-text-3xl tw-font-normal tw-text-center tw-my-1"
          >Total de la venta: ${{ grupo.total }}</span
        >
      </div>

      <DescargarImagenButton :file-name="'venta-'+grupo.ventaId+'-'+ hoyTijuana()" :html-element-props="htmlElement"/>
      

      <!-- <button @click="descargarImagen()">Descargar imagen</button> -->
    </ion-content>
  </ion-modal>
</template>

<script setup lang="ts">
/* import {
  IonPage,
  IonContent,
  IonButton,
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
} from "@ionic/vue";
import VentaActionButtons from "./buttons/VentaActionButtons.vue";
import { ref } from "vue";
import { ventaServicesDB } from "@/services/ventaService.js";
import { computed } from "vue";


const verDetalle = ref(false);

const emit = defineEmits<{ "venta-actualizada": [] }>();
const props = defineProps<{ grupo: any }>();
const ultimoProducto = computed(() => {
  const productos = props.grupo?.detalles ?? [];
  return productos.length ? productos[productos.length - 1].producto : null;
});

async function obtenerUltimoProductoVendido(ventaId: number) {
  const recibirUltimoProducto = await ventaServicesDB.obtenerUltimoProductoVendido(
    ventaId
  );
  console.log(recibirUltimoProducto[0]);

  return recibirUltimoProducto[0];
}



function buscarDetalle(ventaId: number): boolean {
  console.log(ventaId);

  return true;
} */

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
import VentaActionButtons from "./buttons/VentaActionButtons.vue";
import { ref } from "vue";
import { toPng } from "html-to-image";
import { ventaServicesDB } from "@/services/ventaService.js";
import { computed } from "vue";
import DescargarImagenButton from "./buttons/DescargarImagenButton.vue";
import { hoyTijuana } from "@/utils/fechaTijuana.js";
const htmlElement = ref();

const verDetalle = ref(false);

const emit = defineEmits<{ "venta-actualizada": [] }>();
const props = defineProps<{ grupo: any }>();
const ultimoProducto = computed(() => {
  const productos = props.grupo?.detalles ?? [];
  return productos.length ? productos[productos.length - 1].producto : null;
});

async function obtenerUltimoProductoVendido(ventaId: number) {
  const recibirUltimoProducto = await ventaServicesDB.obtenerUltimoProductoVendido(
    ventaId
  );
  console.log(recibirUltimoProducto[0]);

  return recibirUltimoProducto[0];
}

async function descargarImagen() {
  const dataUrl = await toPng(htmlElement.value, { pixelRatio: 2 });
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = "captura.png";
  link.click();
}

function buscarDetalle(ventaId: number): boolean {
  console.log(ventaId);

  return true;
}
</script>
