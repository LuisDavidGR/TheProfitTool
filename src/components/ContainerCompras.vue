<template>
  <div class="tw-flex  tw-flex-col  tw-justify-center tw-items-center  tw-w-full">
    <div class="tw-text-black tw-font-bold tw-w-5/6 tw-mb-2">
    
    <span class="tw-self-start">Historial de compras</span>
    </div>

    <div class="tw-gap-1 tw-bg-cyan-600 tw-w-5/6 tw-p-1 tw-rounded-md tw-mb-5 shadow-standard-bottom-hard">
<!--  tw-bg-sky-200 -->

      <div class="tw-overflow-y-auto">
        <ButtonCrearCompra @compra-creada="recargar" />
      </div>

      <div v-if="datos.length == 0" class="tw-w-full tw-text-center tw-my-4">
        <span class="tw-font-semibold tw-text-white ">Sin historial de compras</span>
      </div>

      <div v-for="compra in datos" :key="compra.compraId"
        class="tw-flex tw-justify-center tw-items-center tw-overflow-y-auto">
        <CardCompra :grupo="compra" @compra-actualizada="recargar" />
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { fechaHoraTijuana } from '@/utils/fechaTijuana';
import { compraServicesDB } from '../services/compraService'
import ButtonCrearCompra from './buttons/ButtonCrearCompra.vue';
import CardCompra from './CardCompra.vue';
import { ref, toRef } from 'vue';
import { hacerGruposVentas } from '@/composables/ventas/obtenerAgrupacion';

const props = defineProps<{rango : any}>();
const {datos, cargando, error, recargar} = hacerGruposVentas(toRef(props, 'rango'), 'compra', 5);


/* 
const comprasAgrupadas = ref<any[]>([])

async function cargarCompras() {
  const detalles = await compraServicesDB.obtenerTodosLosDetallesCompra()
  const agruparCompras: Record<number, any> = {};



  for (const detalle of detalles) {
    if (!agruparCompras[detalle.compra]) {
      agruparCompras[detalle.compra] = {
        compra: {},
        materiales: []
      }
    }

    const detalleCompleto = await compraServicesDB.obtenerInformacionCompra(detalle.compra);
    const materiales = await compraServicesDB.obtenerLosMaterialesEnDetalle(detalle.compra);


    agruparCompras[detalle.compra].materiales = materiales.map((material: any) => {
      return { nombre: material.nombreMaterial, precio: material.costoMaterial, subtotal: material.subtotalMaterial, cantidad: material.cantidadMaterial }
    });


    const resultadoFormateoCompra = detalleCompleto.map((compra: any) => {

      const formateoFecha = new Date(compra.fechaYHora);

      return {
        id: compra.id,
        total: compra.total,
        ...fechaHoraTijuana(compra.fechaYHora)
      };

    });

    agruparCompras[detalle.compra].compra = resultadoFormateoCompra[0];

  }




  comprasAgrupadas.value = Object.values(agruparCompras)
}

cargarCompras() */
</script>
