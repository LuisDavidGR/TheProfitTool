<style></style>

<template>
  <ion-header>
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button color="medium" @click="cancel"><-</ion-button>
      </ion-buttons>
      <ion-title>Generar venta</ion-title>
    </ion-toolbar>
  </ion-header>
  <ion-content class="ion-padding">

    <div class="tw-bg-white tw-w-full tw-mt-4 tw-p-3 tw-rounded-lg">
    <div class="tw-text-black tw-font-semibold">Seleccione los productos vendidos</div>
      <div class="tw-grid tw-grid-cols-2 tw-gap-1 tw-mt-2
       tw-text-black">
        <div  v-for="producto in productosDisponibles" :key="producto.id">
          <ion-checkbox
            :disabled="productoBloqueado(producto)"
            :checked="productoEstaSeleccionado(producto)"
            justify="space-between"
            @ion-change="(event) => alternarProducto(event, producto)"
          >
            {{ producto.nombre }}
          </ion-checkbox>
        </div>
      </div>
    </div>

    <div class="tw-w-full tw-p-3 tw-bg-white tw-mt-3 tw-text-black tw-rounded-lg">
      <div class="tw-my-2 tw-font-semibold">Por cada producto, ingrese la cantidad vendida</div>
      <div v-if="productosSeleccionados.length > 0">
        <div v-for="opcion in productosSeleccionados" :key="opcion.producto.id">
          <label>Cantidad vendido de {{ opcion.producto.nombre }} - ${{ opcion.producto.precio }}: </label>
          <input class="tw-bg-white tw-w-full" type="number" v-model="opcion.cantidad">
        </div>
      </div>
    </div>

    <button class="tw-mt-3 tw-p-2 tw-w-full tw-bg-green-400 tw-rounded" @click="guardarVenta">Confirmar venta</button>

  </ion-content>
</template>

<script setup lang="ts">
import { productoService } from '@/services/productoService';
import { detallesVenta, ventas } from '@/services/ventaService';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  modalController,
  IonCheckbox
} from '@ionic/vue';
import { ref } from 'vue';
import type { Venta, Producto } from '@/models/types';

const fechaActual: Date = new Date();

const props = defineProps<{
  ventaExistente?: Venta
}>()

const emit = defineEmits<{ 'venta-actualizada': [] }>()

const cancel = () => modalController.dismiss(null, 'cancel');

const productosDisponibles = ref<any[]>([])

async function cargarProductos() {
  productosDisponibles.value = await productoService.obtenerTodos()
}

cargarProductos()

const productosSeleccionados = ref<any[]>([]);

const alternarProducto = (event: CustomEvent, producto: Producto) => {
  if (event.detail.checked) {
    productosSeleccionados.value.push({ producto, cantidad: 0 })
  } else {
    productosSeleccionados.value = productosSeleccionados.value.filter(
      (item: any) => item.producto.id !== producto.id
    )
  }
};

const productoEstaSeleccionado = (producto: any) => {
  return productosSeleccionados.value.some(
    (item: any) => item.producto.id === producto.id
  )
}
 
let ventaActual: Venta

if (props.ventaExistente) {
  ventaActual = props.ventaExistente
  for (const detalle of detallesVenta) {
    if (ventaActual.id === detalle.venta.id) {
      productosSeleccionados.value.push({ producto: detalle.producto, cantidad: detalle.cantidad });
    }
  }
}

const productoBloqueado = (producto: any) => {
  const encontrado = productosSeleccionados.value.find(
    (item: any) => item.producto.id === producto.id
  )
  return encontrado ? encontrado.cantidad > 0 : false
}

const guardarVenta = () => {
  if (props.ventaExistente) {
    ventaActual = props.ventaExistente
    for (const opcion of productosSeleccionados.value) {
      const detalleExistente = detallesVenta.find(
        (d: any) => d.venta.id === ventaActual.id && d.producto.id === opcion.producto.id
      )
      if (detalleExistente) {
        detalleExistente.cantidad = opcion.cantidad
        detalleExistente.subtotal = opcion.producto.precio * opcion.cantidad
      } else {
        detallesVenta.push({
          venta: ventaActual,
          producto: opcion.producto,
          cantidad: opcion.cantidad,
          subtotal: opcion.producto.precio * opcion.cantidad
        })
      }
    }
    let totalNuevaVenta = 0;

        for (const opcion of productosSeleccionados.value){
      totalNuevaVenta += opcion.producto.precio * opcion.cantidad 
    }
    ventaActual.total = totalNuevaVenta;
  } else {
    const fechaFormateada: string = `${fechaActual.getFullYear()}-${fechaActual.getMonth() + 1}-${fechaActual.getDate()}`;
    const horaFormateada: string = `${fechaActual.getHours()}:${fechaActual.getMinutes()}`;

    const nuevoId = ventas.length > 0 ? (ventas[ventas.length - 1].id + 1) : 1;
    let totalNuevaVenta = 0;

    for (const opcion of productosSeleccionados.value){
      totalNuevaVenta += opcion.producto.precio * opcion.cantidad 
    }

    ventas.push({ id: nuevoId, total: totalNuevaVenta, fecha: fechaFormateada, hora: horaFormateada })

    for (const opcion of productosSeleccionados.value) {
      const subtotalCal: number = opcion.producto.precio * opcion.cantidad
      detallesVenta.push({
        venta: ventas[ventas.length - 1],
        producto: opcion.producto,
        cantidad: opcion.cantidad,
        subtotal: subtotalCal
      })
    }
  }

  emit('venta-actualizada')
  modalController.dismiss(null, 'confirm')
}
</script>
