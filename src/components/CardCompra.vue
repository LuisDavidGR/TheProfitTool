<template>
  <div
    class="tw-flex tw-items-stretch tw-justify-between tw-gap-3 tw-w-full tw-m-2 tw-p-3 tw-rounded-md tw-bg-white tw-text-black tw-text-sm lg:tw-font-bold tw-shadow-md">

    <!-- Los mismo como esta en cardVenta ver detalle y filtros de busqueda -->

    <div @click="verDetalle = true" class="tw-rounded-md tw-cursor-pointer tw-flex tw-flex-col tw-flex-1 tw-min-w-0 tw-gap-1">
      <div class="tw-flex tw-flex-wrap tw-items-baseline tw-justify-between tw-gap-x-2">
        <span class="tw-font-bold">Compra #{{ grupo.compraId }}</span>

      </div>
      <span class="tw-text-sm tw-font-normal tw-text-black">
        {{ grupo.fecha }} · {{ grupo.hora }}
      </span>

      <span class="tw-truncate tw-text-sm tw-font-normal">
        Último material: {{ ultimoMaterial }}
      </span>

      <span class="tw-mt-auto tw-font-bold">
        Total: ${{ grupo.total }}
      </span>
    </div>

    <div class="tw-flex tw-shrink-0 tw-items-center">
      <CompraActionButtons :compra="{id: grupo.compraId, total: grupo.total, notas: grupo.notas}" :materiales="grupo.materiales"
        @compra-actualizada="emit('compra-actualizada')" />

    </div>
  </div>


  <ion-modal class="modal-component" :is-open="verDetalle" @did-dismiss="verDetalle = false">
    <ion-header>
      <ion-toolbar  class="toolbar-component">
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
        <span class="card-title tw-pt-3 tw-text-center">RECIBO DE LA COMPRA #{{ grupo.compraId }}</span>
        <span class="card-date tw-text-2xl tw-mb-4 tw-text-center">
          Generado: Fecha: {{ grupo.fecha }}. Hora: {{ grupo.hora }}</span>

        <ul>
          <li class="card-element-name tw-text-2xl tw-mb-2 tw-font-medium" v-for="(item, index) in grupo.detalles" :key="index">
            {{ item.material }}:
            <br />
            <span class="card-quantities  tw-text-lg tw-font-extralight">Cantidad vendida: {{ item.cantidad }} Total: ${{ item.subtotal
              }}</span>
          </li>
        </ul>

        <span class="card-total tw-mt-auto tw-text-3xl tw-font-normal tw-text-center tw-my-1">Total de la compra: ${{
          grupo.total
        }}</span>
      </div>
      <DescargarImagenButton :file-name="'compra-'+grupo.compraId+'-'+ hoyTijuana()" :html-element-props="htmlElement"/>
      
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
import CompraActionButtons from './buttons/CompraActionButtons.vue';
import { computed, ref } from 'vue';
import DescargarImagenButton from "./buttons/DescargarImagenButton.vue";
import { hoyTijuana } from "@/utils/fechaTijuana.js";

const htmlElement = ref();

const emit = defineEmits<{ 'compra-actualizada': [] }>()
const verDetalle = ref(false);
const props = defineProps<{ grupo: any }>()


const ultimoMaterial = computed(() => {
  const materiales = props.grupo?.detalles ?? [];
  return materiales.length ? materiales[materiales.length - 1].material : null;
});

</script>
