<template>
<div class="card tw-text-sm lg:tw-font-bold tw-bg-white tw-text-black tw-flex-col tw-flex tw-justify-center tw-items-center tw-w-full tw-m-2 tw-rounded-md" >
		<span class="card-title tw-font-bold">Venta #{{ grupo.venta.id }}</span>
<span class="tw-text-[10px]">Fecha {{ fechaObtenida }} Hora {{ horaObtenida }}</span>
<ul>
  <li v-for="(item, index) in grupo.productos" :key="index">
    {{ item.producto.nombre }}: {{ item.cantidad }} - ${{ item.subtotal }}
  </li>
</ul>
		<ActionButtons :venta="grupo.venta" :productos="grupo.productos" @venta-actualizada="emit('venta-actualizada')" /> 
</div>
</template>

<script setup lang="ts">

import { venta } from '@/services/ventaServices';
const fecha: Date = new Date();
const emit = defineEmits<{ 'venta-actualizada': [] }>()

const fechaObtenida: String = `${fecha.getDay()}/${fecha.getMonth()}/${fecha.getFullYear()}`;

const horaObtenida = `${fecha.getHours()}:${fecha.getMinutes()}`;
import ActionButtons from './buttons/ActionButtons.vue';

const props = defineProps<{ grupo: any }>()

</script>
