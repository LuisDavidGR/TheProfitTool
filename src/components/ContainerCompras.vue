<template>
    <div class="tw-flex tw-justify-center tw-items-center  tw-w-full">
        <div class="tw-gap-1 tw-bg-slate-400 tw-w-5/6 tw-p-1 tw-rounded-xl tw-mb-5">
        
            <div class="tw-overflow-y-auto">
                <ButtonCrearCompra @compra-creada="cargarCompras" />
            </div>

            <div v-for="compra in comprasAgrupadas" :key="compra.compra.id" class="tw-flex tw-justify-center tw-items-center tw-overflow-y-auto">
                <CardCompra :grupo="compra" @compra-actualizada="cargarCompras" />
            </div>

        </div> 
    </div>
</template>

<script setup lang="ts">
import { compraServices } from '../services/compraService'
import ButtonCrearCompra from './buttons/ButtonCrearCompra.vue';
import CardCompra from './CardCompra.vue';
import { ref } from 'vue';

const comprasAgrupadas = ref<any[]>([])

async function cargarCompras() {
  const detalles = await compraServices.obtenerTodos()
  const comprasPorId: Record<number, any> = {}

  for (const detalle of detalles) {
    if (!comprasPorId[detalle.compra.id]) {
      comprasPorId[detalle.compra.id] = {
        compra: detalle.compra,
        materiales: []
      }
    }
    comprasPorId[detalle.compra.id].materiales.push({
      materia: detalle.materia,
      cantidad: detalle.cantidad,
      subtotal: detalle.subtotal
    })
  }

  comprasAgrupadas.value = Object.values(comprasPorId)
}

cargarCompras()
</script>
