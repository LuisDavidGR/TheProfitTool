<template>
  <div class="tw-flex tw-justify-center tw-items-center">
    <div class="tw-grid tw-grid-cols-2 tw-gap-1 tw-bg-slate-400 tw-w-5/6 tw-p-1 tw-rounded-xl tw-mb-5">

      <div>
        <ButtonCrearVenta @venta-creada="cargarVentas" />
      </div>

      
<!-- Filtro por fecha y rango de fecha -->
      <div v-for="venta in ventasAgrupadas" :key="venta.id" class="tw-flex tw-justify-center">
        <CardVenta :grupo="venta" @venta-actualizada="cargarVentas" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ventaServicesDB } from '../services/ventaService'
import ButtonCrearVenta from './buttons/ButtonCrearVenta.vue';
import CardVenta from './CardVenta.vue';
import {hacerGruposVentas} from '../composables/ventas/obtenerAgrupacion';
import { ref, toRef } from 'vue';



const props = defineProps<{rango : any}>();
const ventasAgrupadas = ref<any[]>([])
const {ventas, cargando, error} = hacerGruposVentas(toRef(props, 'rango'));


async function cargarVentas() {
  const detalles = await ventaServicesDB.obtenerTodosLosDetallesVenta() // Se obtienen todos los detallesVenta
  const agruparVentasConProductos: Record<number, any> = {} // Agrupacion de ventas por detalle




  for (const detalle of detalles) {
    if (!agruparVentasConProductos[detalle.venta]) {
      agruparVentasConProductos[detalle.venta] = {
        venta: {},
        productos: []
      }
    }
    console.log("detalle",detalle);
    console.log("venta en detalle",detalle.venta);

    const detalleCompleto = await ventaServicesDB.obtenerInformacionVenta(detalle.venta);
    const productos = await ventaServicesDB.obtenerLosProductosDeVentaPorDetalle(detalle.venta);

    console.log("detalleCompleto",detalleCompleto);
    console.log("productos",productos);

    agruparVentasConProductos[detalle.venta].productos = productos.map((productos: any) => {
      return { nombre: productos.nombreProducto, precio: productos.precioProducto, subtotal: productos.subtotalProducto, cantidad: productos.cantidadProducto }
    });


    /*  v.id as venta, v.fechaYHora as fechaYHora,v.total as ventaTotal, dv.subtotal as detalleSubtotal, dv.id as detalle  */
    const resultadoFormateoVenta = detalleCompleto.map((venta: any) => {

      const formateoFecha = new Date(venta.fechaYHora);

      return {
        id: venta.id,
        total: venta.total,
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

    console.log(resultadoFormateoVenta);
    

    agruparVentasConProductos[detalle.venta].venta = resultadoFormateoVenta[0];

  }

    ventasAgrupadas.value = Object.values(agruparVentasConProductos);

}

cargarVentas()
</script>
