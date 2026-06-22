<template>
    <div  class="tw-flex tw-justify-center tw-items-center ">
        <div class="tw-grid tw-grid-cols-2 tw-gap-1 tw-bg-slate-400 tw-w-5/6 tw-p-1 tw-rounded-xl tw-mb-5" >
        
            <div class="tw-overflow-y-auto">
                <BigButton @venta-creada="procesar2"></BigButton>
            </div>

            <div v-for="venta in ventasAgrupadas" :key="venta.venta.id" class="tw-flex tw-justify-center tw-items-center tw-overflow-y-auto">
                <CardRecipe :grupo="venta" @venta-actualizada="procesar2"/>
            </div>                                
        </div>
    
    </div>

</template>

<script setup lang="ts">
import { ventaServices } from '../services/ventaServices.ts'
import BigButton from './buttons/BigButton.vue';
import CardRecipe from './CardRecipe.vue';
import { ref } from 'vue';

const ventasAgrupadas = ref<any[]>([])

async function procesar2() {
  const detalles = await ventaServices.obtenerTodos()
  const grupos: Record<number, any> = {}

  for (const d of detalles) {
    if (!grupos[d.venta.id]) {
      grupos[d.venta.id] = {
        venta: d.venta,
        productos: []
      }
    }
    grupos[d.venta.id].productos.push({
      producto: d.producto,
      cantidad: d.cantidad,
      subtotal: d.subtotal * d.cantidad
    })
  }

  ventasAgrupadas.value = Object.values(grupos)
}

procesar2()

</script>
