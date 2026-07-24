<template>
  <div class="tw-flex tw-text-sm lg:tw-font-bold tw-bg-white tw-text-black  tw-w-full tw-m-2 tw-rounded-md">

    <div>
    
    <span class="tw-p-3 tw-font-bold">Compra #{{ grupo.compra.id }}</span>
    <span class="tw-text-[10px]">Fecha {{ grupo.compra.fecha }} Hora {{ grupo.compra.hora }}</span>
    <ul class="tw-px-3 tw-py-1">
      <li v-for="(item, index) in grupo.materiales" :key="index">
        {{ item.materia.nombre }}: {{ item.cantidad }} uds - ${{ item.subtotal }}
      </li>
    </ul>
    </div>

    <div class="tw-ml-auto">

    <CompraActionButtons :compra="grupo.compra" :materiales="grupo.materiales" @compra-actualizada="emit('compra-actualizada')" />

    </div>




  </div>
</template>

<script setup lang="ts">
import CompraActionButtons from './buttons/CompraActionButtons.vue';

const emit = defineEmits<{ 'compra-actualizada': [] }>()

const props = defineProps<{ grupo: any }>()
</script>
