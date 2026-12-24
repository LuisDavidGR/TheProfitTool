<template>
  <div class="tw-flex tw-flex-col tw-justify-center tw-items-center">
    <div class="tw-text-black tw-font-bold tw-w-5/6 tw-mb-2">
    
    <span class="tw-self-start">Historial de ventas</span>
    </div>
    <div class="tw-grid tw-grid-cols-2 tw-gap-1 tw-bg-cyan-600 tw-w-5/6 tw-p-1 tw-rounded-md tw-mb-5 shadow-standard-bottom-hard">

      <div>
        <ButtonCrearVenta @venta-creada="recargar" />
      </div>

              <div
      v-if="datos.length == 0"
    class="tw-bg-transparent tw-text-white tw-flex-col tw-flex tw-justify-center tw-items-center tw-m-2 tw-rounded-md tw-cursor-pointer tw-h-56 tw-min-56 tw-max-h-56   tw-text-center tw-font-semibold"
  >
<!--     <svg class="tw-w-1/2 tw-h-16 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg> -->
    
    <span class="tw-w-full tw-h-16">
    Sin historial de ventas
    </span>
  </div>

      
<!-- Filtro por fecha y rango de fecha -->
      <div v-for="venta in datos" :key="venta.ventaId" class="tw-flex tw-justify-center">
        <CardVenta :grupo="venta" @venta-actualizada="recargar" />
      </div>



    </div>
  </div>
</template>

<script setup lang="ts">
import ButtonCrearVenta from './buttons/ButtonCrearVenta.vue';
import CardVenta from './CardVenta.vue';
import {hacerGruposVentas} from '../composables/ventas/obtenerAgrupacion';
import { reactive, ref, toRef } from 'vue';



const props = defineProps<{rango : any}>();
const {datos, cargando, error, recargar} = hacerGruposVentas(toRef(props, 'rango'), 'venta', 5);




</script>
