<template>
  <div class="tw-flex tw-justify-center tw-items-center  tw-w-full">
    <div class="tw-gap-1 tw-bg-slate-400 tw-w-5/6 tw-p-1 tw-rounded-xl tw-mb-5">

      <div class="tw-overflow-y-auto">
        <ButtonCrearCompra @compra-creada="cargarCompras" />
      </div>

      <div v-for="compra in comprasAgrupadas" :key="compra.compra.id"
        class="tw-flex tw-justify-center tw-items-center tw-overflow-y-auto">
        <CardCompra :grupo="compra" @compra-actualizada="cargarCompras" />
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { compraServicesDB } from '../services/compraService'
import ButtonCrearCompra from './buttons/ButtonCrearCompra.vue';
import CardCompra from './CardCompra.vue';
import { ref } from 'vue';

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
        fecha: formateoFecha.toLocaleDateString('es-MX',
          {
            day: '2-digit', month: '2-digit', year: 'numeric'
          }),
        hora: formateoFecha.toLocaleTimeString('es-MX',
          {
            hour: '2-digit', minute: '2-digit', hour12: true
          })
      };

    });

    agruparCompras[detalle.compra].compra = resultadoFormateoCompra[0];

  }




  comprasAgrupadas.value = Object.values(agruparCompras)
}

cargarCompras()
</script>
