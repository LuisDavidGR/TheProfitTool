<template>
  <div class="card tw-text-sm lg:tw-font-bold tw-bg-white tw-text-black tw-flex-col tw-flex tw-justify-center tw-items-center tw-w-full tw-m-2 tw-rounded-md tw-min-h-48 tw-max-h-48 tw-overflow-y-auto">
    <span class="card-title tw-font-bold tw-pt-3">Venta #{{ grupo.venta.id }}</span>
    <span class="tw-text-[10px]">Fecha {{ grupo.venta.fecha }} Hora {{ grupo.venta.hora }}</span>
    <ul>
      <li v-for="(item, index) in grupo.productos" :key="index">
        {{ item.producto.nombre }}: 
        <br>
        <span>cant. {{ item.cantidad }} - ${{ item.subtotal }}</span>
      </li>
    </ul>
    <span>Total de la venta: {{ grupo.venta.total }}</span>
    <VentaActionButtons class="tw-mt-auto" :venta="grupo.venta" :productos="grupo.productos" @venta-actualizada="emit('venta-actualizada')" />
  </div>
</template>

<script setup lang="ts">
import VentaActionButtons from './buttons/VentaActionButtons.vue';
import { ventas } from '@/services/ventaService'

const fechaActual: Date = new Date();
const emit = defineEmits<{ 'venta-actualizada': [] }>()

const fechaFormateada: String = `${fechaActual.getDay()}/${fechaActual.getMonth() + 1}/${fechaActual.getFullYear()}`;
const horaFormateada = `${fechaActual.getHours()}:${fechaActual.getMinutes()}`;

const props = defineProps<{ grupo: any }>()
</script>
