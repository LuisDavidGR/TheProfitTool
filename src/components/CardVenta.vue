<template>
  <div class="card tw-text-sm lg:tw-font-bold tw-bg-white tw-text-black tw-flex-col tw-flex tw-justify-center tw-items-center tw-w-full tw-m-2 tw-rounded-md">
    <span class="card-title tw-font-bold">Venta #{{ grupo.venta.id }}</span>
    <span class="tw-text-[10px]">Fecha {{ fechaFormateada }} Hora {{ horaFormateada }}</span>
    <ul>
      <li v-for="(item, index) in grupo.productos" :key="index">
        {{ item.producto.nombre }}: {{ item.cantidad }} - ${{ item.subtotal }}
      </li>
    </ul>
    <VentaActionButtons :venta="grupo.venta" :productos="grupo.productos" @venta-actualizada="emit('venta-actualizada')" />
  </div>
</template>

<script setup lang="ts">
import VentaActionButtons from './buttons/VentaActionButtons.vue';

const fechaActual: Date = new Date();
const emit = defineEmits<{ 'venta-actualizada': [] }>()

const fechaFormateada: String = `${fechaActual.getDay()}/${fechaActual.getMonth() + 1}/${fechaActual.getFullYear()}`;
const horaFormateada = `${fechaActual.getHours()}:${fechaActual.getMinutes()}`;

const props = defineProps<{ grupo: any }>()
</script>
