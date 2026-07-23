<template>
    <div class="tw-flex tw-justify-center tw-items-center">
        <div class="tw-grid tw-grid-cols-2 tw-gap-1 tw-bg-slate-400 tw-w-5/6 tw-p-1 tw-rounded-xl tw-mb-5">
        
            <div class="tw-overflow-y-auto">
                <ButtonCrearVenta @venta-creada="cargarVentas" />
            </div>

            <div v-for="venta in ventasAgrupadas" :key="venta.venta.id" class="tw-flex tw-justify-center tw-items-center tw-overflow-y-auto">
                <CardVenta :grupo="venta" @venta-actualizada="cargarVentas" />
            </div>                                
        </div>
    </div>
</template>

<script setup lang="ts">
import { ventaServices } from '../services/ventaService'
import ButtonCrearVenta from './buttons/ButtonCrearVenta.vue';
import CardVenta from './CardVenta.vue';
import { ref } from 'vue';

const ventasAgrupadas = ref<any[]>([])

async function cargarVentas() {
  const detalles = await ventaServices.obtenerTodos()
  const ventasPorId: Record<number, any> = {}

  for (const detalle of detalles) {
    if (!ventasPorId[detalle.venta.id]) {
      ventasPorId[detalle.venta.id] = {
        venta: detalle.venta,
        productos: []
      }
    }
    ventasPorId[detalle.venta.id].productos.push({
      producto: detalle.producto,
      cantidad: detalle.cantidad,
      subtotal: detalle.subtotal * detalle.cantidad
    })
  }

  ventasAgrupadas.value = Object.values(ventasPorId)
}

cargarVentas()
</script>
