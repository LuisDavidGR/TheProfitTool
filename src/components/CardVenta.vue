<template>
  <div
    class="card tw-text-sm lg:tw-font-bold tw-bg-white tw-text-black tw-flex-col tw-flex tw-justify-center tw-items-center tw-w-full tw-m-2 tw-rounded-md tw-min-h-48 tw-max-h-48 tw-overflow-y-auto"
  >
    <div
      class="tw-text-black tw-flex-col tw-flex tw-justify-center tw-items-center tw-m-2 tw-rounded-md tw-overflow-y-auto tw-cursor-pointer"
      @click="verDetalle = buscarDetalle(grupo.venta.id)"
    >
      <span class="card-title tw-font-bold tw-pt-3">Venta #{{ grupo.venta.id }}</span>
      <span class="tw-text-[10px]"
        >Fecha {{ grupo.venta.fecha }} Hora {{ grupo.venta.hora }}</span
      >

      <span>Último producto vendido:</span>
      <span v-if="ultimoProducto">
        {{ ultimoProducto.nombre }}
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

    <div>
      <span class="tw-font-bold">Total de la venta: </span>${{ grupo.venta.total }}
    </div>
    <VentaActionButtons
      class="tw-mt-auto"
      :venta="grupo.venta"
      :productos="grupo.productos"
      @venta-actualizada="emit('venta-actualizada')"
    />
  </div>

  <!-- Modal -->

  <ion-modal :is-open="verDetalle" @did-dismiss="verDetalle = false">
    <ion-header>
      <ion-toolbar>
        <ion-title> Detalle </ion-title>
        <ion-buttons slot="end">
          <ion-button @click="verDetalle = false">Cerrar</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="tw-p-4 tw-flex-col tw-flex tw-min-h-full">
        <span class="card-title tw-font-bold tw-pt-3 tw-text-center"
          >RECIBO DE LA VENTA #{{ grupo.venta.id }}</span
        >
        <span class="tw-text-lg tw-mb-4 tw-text-center">
          Generado: Fecha: {{ grupo.venta.fecha }}. Hora: {{ grupo.venta.hora }}</span
        >

        <ul>
          <li
            class="tw-text-lg tw-mb-2 tw-font-semibold"
            v-for="(item, index) in grupo.productos"
            :key="index"
          >
            {{ item.nombre }}:
            <br />
            <span class="tw-text-base tw-font-normal"
              >Cantidad vendida: {{ item.cantidad }} Total: ${{ item.subtotal }}</span
            >
          </li>
        </ul>

        <span class="tw-mt-auto tw-text-xl tw-font-bold tw-text-center tw-my-4"
          >Total de la venta: ${{ grupo.venta.total }}</span
        >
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
import VentaActionButtons from "./buttons/VentaActionButtons.vue";
import { ref } from "vue";
import { ventaServicesDB } from "@/services/ventaService.js";
import { computed } from "vue";

const verDetalle = ref(false);

const emit = defineEmits<{ "venta-actualizada": [] }>();
const props = defineProps<{ grupo: any }>();
const ultimoProducto = computed(() => {
  const productos = props.grupo?.productos ?? [];
  return productos.length ? productos[productos.length - 1] : null;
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
}
</script>
