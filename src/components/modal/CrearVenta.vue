<style></style>

<template>
  <ion-header>
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button color="medium" @click="cancel">X</ion-button>
      </ion-buttons>
      <ion-title>{{ textoBotonTitle }}</ion-title>
    </ion-toolbar>
  </ion-header>
  <ion-content class="ion-padding">

    <div class="tw-bg-white tw-w-full tw-mt-4 tw-p-3 tw-rounded-lg">
      <div class="tw-text-black tw-font-semibold" @click="">Seleccione los productos vendidos</div>
      <div class="tw-grid tw-grid-cols-2 tw-gap-1 tw-mt-2
       tw-text-black">
        <div v-for="producto in productosDisponibles" :key="producto.id">
          <ion-checkbox :disabled="productoBloqueado(producto)" :checked="productoEstaSeleccionado(producto)"
            justify="space-between" @ion-change="(event) => alternarProducto(event, producto)">
            {{ producto.nombre }}
          </ion-checkbox>
        </div>
      </div>
    </div>
    <!--FIX:  -->
    <button class="tw-mt-3 tw-p-2 tw-w-full tw-bg-blue-400 tw-rounded" @click="editarProductos = true">Editar los
      productos</button>

    <div class="tw-w-full tw-p-3 tw-bg-white tw-mt-3 tw-text-black tw-rounded-lg">
      <div class="tw-my-2 tw-font-semibold">Por cada producto, ingrese la cantidad vendida</div>
      <div v-if="productosSeleccionados.length > 0">
        <div v-for="opcion in productosSeleccionados" :key="opcion.producto.id">
          <label>Cantidad vendido de {{ opcion.producto.nombre }} - ${{
            opcion.producto.precio }}: </label>
          <input class="tw-bg-white tw-w-full tw-p-3" type="number" v-model="opcion.cantidad"
            @change="desmarcarCheckBox(opcion)">

        </div>
        <label>Descripción: </label>

        <textarea class="tw-my-2 tw-bg-white tw-border tw-w-full tw-rounded-md tw-p-3" v-model="notas"
          placeholder="Escribe una descripción (opcional)..."></textarea>

      </div>
    </div>

    <button class="tw-mt-3 tw-p-2 tw-w-full tw-bg-green-400 tw-rounded" @click="guardarVenta">{{ textoBoton
      }}</button>

  </ion-content>

  <ion-modal class="modal-producto" :is-open="editarProductos" @did-dismiss="editarProductos = false">
    <ion-header>
      <ion-toolbar>
        <ion-title> Detalle
        </ion-title>
        <ion-buttons slot="end">
          <ion-button @click="editarProductos = false">Cerrar</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="modal-content">
      <div class="tw-p-4 tw-flex-col tw-flex" v-for="producto in productosDisponibles" :key="producto.id">
        <label>Nombre del producto:
          <input type="text" v-model="producto.nombre">
        </label>

        <label>Precio:
          <input type="number" v-model="producto.precio">
        </label>

        <label>Stock:
          <input type="number" v-model="producto.stock">
        </label>

        <label>Descripcion:
          <input type="text" v-model="producto.descripcion">
        </label>

        <button @click="actualizarDatosProductos(producto.id)">Cambiar</button>
      </div>
    </ion-content>
  </ion-modal>
</template>

<script setup lang="ts">
import { productoServiceDB } from '@/services/productoService';
import { ventaServicesDB } from '@/services/ventaService';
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
import { computed, onMounted, ref } from 'vue';
import type { Venta, Producto } from '@/models/types';

const fechaActual: Date = new Date();

const props = defineProps<{
  ventaExistente?: Venta
}>()

const emit = defineEmits<{ 'venta-actualizada': [] }>()

const cancel = () => modalController.dismiss(null, 'cancel');

const productosDisponibles = ref<any[]>([]);
const productosSeleccionados = ref<any[]>([]);
const notas = ref();
let ventaActual: Venta;
let buttonText = "";
let esEdicion = computed(() => Boolean(props.ventaExistente));
const textoBoton = computed(() => esEdicion.value ? 'Editar venta' : 'Confirmar venta')
const textoBotonTitle = computed(() => esEdicion.value ? 'Editar la venta' : 'Generar la venta')

const editarProductos = ref(false);

async function cargarProductos() {
  productosDisponibles.value = await productoServiceDB.obtenerTodos()

}

// await cargarProductos()

async function actualizarDatosProductos(idProducto: number) {
  const obtenerValoresDelProducto = productosDisponibles.value.find((producto: any) => producto.id == idProducto);
  console.log(obtenerValoresDelProducto);

  const enviarDatos = {
    nombre: obtenerValoresDelProducto.nombre,
    precio: Number(obtenerValoresDelProducto.precio),
    stock: Number(obtenerValoresDelProducto.stock),
    descripcion: obtenerValoresDelProducto.descripcion,
  }
  await productoServiceDB.actualizarProducto(enviarDatos, idProducto);

}

async function inicializarVenta() { // Función que carga los productos de una venta en edicion y si no es asi solo carga los productos
  await cargarProductos();

  if (!props.ventaExistente) return;

  ventaActual = props.ventaExistente

  const detalles = await ventaServicesDB.obtenerTodosLosDetallesVenta();

  for (const detalle of detalles) {
    if (ventaActual.id !== detalle.venta) continue;
    const producto = productosDisponibles.value.find(productoF => productoF.id === detalle.producto);
    if (producto) {
      productosSeleccionados.value.push({ producto, cantidad: detalle.cantidad });
    }
  }

}


onMounted(() => {
  void inicializarVenta();
})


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



const desmarcarCheckBox = (opcion: any) => {
  if (Number(opcion.cantidad) <= 0) {
    productosSeleccionados.value = productosSeleccionados.value.filter((value: any) => value.producto.id !== opcion.producto.id);
  }
  return
}

const productoBloqueado = (producto: any) => {
  const encontrado = productosSeleccionados.value.find(
    (item: any) => item.producto.id === producto.id
  )
  return encontrado ? encontrado.cantidad > 0 : false
}

async function guardarVenta() {

  if (productosSeleccionados.value.length == 0) return;
  if (!productosSeleccionados.value.some(v => Number(v.cantidad) > 0)) return;

  if (props.ventaExistente) {
    ventaActual = props.ventaExistente
    for (const opcion of productosSeleccionados.value.filter((value: any) => value.cantidad > 0)) {

      async function procesarBusquedaDetalle() {
        //Devuelve array

        const detalleExistente = await ventaServicesDB.buscarDetalleVenta(ventaActual.id, opcion.producto.id)

        if (detalleExistente.length > 0) {
          const detalle = detalleExistente[0];
          await ventaServicesDB.actualizarDetalleVenta(detalle.id, opcion.cantidad, opcion.producto.precio * opcion.cantidad)
          /*         detalleExistente.cantidad = opcion.cantidad
            detalleExistente.subtotal = opcion.producto.precio * opcion.cantidad */
        } else {
          await ventaServicesDB.insertarDetalleVenta({
            venta: ventaActual.id,
            producto: opcion.producto.id,
            cantidad: opcion.cantidad,
            subtotal: opcion.producto.precio * opcion.cantidad
          })
        }
      }

      await procesarBusquedaDetalle()

    }

    const detallesDeVenta = await ventaServicesDB.buscarLosDetallesDeLaVentaActual(ventaActual.id);

    const productosIds = detallesDeVenta.map((venta: any) => venta.idProducto);

    const productosSeleccionadosIds = productosSeleccionados.value.filter((v: any) => v.cantidad > 0).map(v => v.producto.id);

    const productosDeseleccionados = productosIds.filter((value: any) => !productosSeleccionadosIds.includes(value));

    const obtenerDetallesIdsProductosDeseleccionados = await ventaServicesDB.buscarLosDetallesPorVentaYProductos(productosDeseleccionados, ventaActual.id);

    const mapeoDetallesIdsDeseleccionados = obtenerDetallesIdsProductosDeseleccionados.map((value: any) => value.id);

    await ventaServicesDB.eliminarDetallesVenta(mapeoDetallesIdsDeseleccionados);


    let totalNuevaVenta = 0;

    for (const opcion of productosSeleccionados.value) {

      totalNuevaVenta += opcion.producto.precio * opcion.cantidad
    }

    await ventaServicesDB.actualizarTotalVenta(ventaActual.id, totalNuevaVenta);

  } else {
    const fechaFormateada: string = `${fechaActual.getFullYear()}-${fechaActual.getMonth() + 1}-${fechaActual.getDate()}`;
    buttonText = "Confirmar la venta";

    // const nuevoId = ventas.length > 0 ? (ventas[ventas.length - 1].id + 1) : 1;
    let totalNuevaVenta = 0;

    for (const opcion of productosSeleccionados.value) {
      totalNuevaVenta += opcion.producto.precio * opcion.cantidad
    }

    let venta = await ventaServicesDB.insertarVenta({ total: totalNuevaVenta, notas: notas.value, fechaYHora: fechaActual.toISOString() })

    //Devuelve array
    for (const opcion of productosSeleccionados.value) {
      await ventaServicesDB.insertarDetalleVenta({
        venta: venta,
        producto: opcion.producto.id,
        cantidad: opcion.cantidad,
        subtotal: opcion.producto.precio * opcion.cantidad
      })
    }
  }

  emit('venta-actualizada')
  modalController.dismiss(null, 'confirm')
}
</script>
