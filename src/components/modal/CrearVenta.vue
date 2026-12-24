<style></style>

<template>
  <ion-header>
    <ion-toolbar class="modal-fullscreen-toolbar">
      <ion-buttons slot="start">
        <ion-button color="medium" @click="cancel">      <svg class="tw-w-5 tw-h-5 tw-fill-white">
        <use xlink:href="/sprite.svg#icon-arrow-back"></use>
      </svg></ion-button>
      </ion-buttons>
      <ion-title>{{ textoBotonTitle }}</ion-title>
    </ion-toolbar>
  </ion-header>
  <ion-content class="modal-fullscreen-content ion-padding">

    <div class="tw-bg-white tw-w-full tw-mt-4 tw-p-3 tw-rounded-lg shadow-aesthetic">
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
    <button class="tw-my-4 tw-p-2 tw-w-full tw-bg-cyan-600 tw-rounded shadow-standard-bottom tw-text-md tw-font-extrabold" @click="editarProductos = true">Editar los
      productos</button>


    <span class="tw-text-black tw-font-bold tw-text-lg">Total: ${{ totalReactivo() }}</span> 

    <div class="tw-w-full tw-p-3 tw-bg-white tw-mt-3 tw-text-black tw-rounded-lg shadow-aesthetic">
      <div class="tw-my-2 tw-font-semibold">Por cada producto, ingrese la cantidad vendida</div>
      <div v-if="productosSeleccionados.length > 0">
        <div v-for="opcion in productosSeleccionados" :key="opcion.producto.id">
          <label>Cantidad vendido de {{ opcion.producto.nombre }} - ${{
            opcion.precioUnitario }}: </label> <!-- Muestra cuanto costo ese dia -->
          <input class="tw-bg-white tw-w-full tw-p-3 tw-border" type="number" v-model="opcion.cantidad"
            @change="desmarcarCheckBox(opcion)" >

        </div>
        <label>Descripción: </label>

        <textarea class="tw-my-2 tw-bg-white tw-border tw-w-full tw-rounded-md tw-p-3" v-model="notas"
          placeholder="Escribe una descripción (opcional)..."></textarea>

      </div>
    </div>

    <button class="tw-my-6 tw-p-2 tw-w-full tw-text-md tw-font-extrabold tw-bg-emerald-400 tw-rounded shadow-standard-bottom" @click="guardarVenta">{{ textoBoton
      }}</button>

  </ion-content>

  <ion-modal class="modal-component" :is-open="editarProductos" @did-dismiss="editarProductos = false">
    <ion-header>
      <ion-toolbar class="toolbar-component">
        <ion-title> Editar productos
        </ion-title>
        <ion-buttons slot="end">
          <ion-button @click="editarProductos = false"><svg class="tw-w-5 tw-h-5 tw-fill-white">
        <use xlink:href="/sprite.svg#icon-close"></use>
      </svg></ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

     <!--      <label for="nombre">Nombre</label>
          <input v-model="nombre" class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-outline-1 tw-rounded-md tw-p-3" required type="text"
            placeholder="Añade un nombre">
          <label for="nombre">Precio</label>
          <input v-model="precio" class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-rounded-md tw-p-3" required type="number"
            placeholder="Añade un precio al producto">
          <label for="nombre">Stock</label>
          <input v-model="stock" class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-rounded-md tw-p-3" required type="number"
            placeholder="Añade la cantidad de producto">
          <label for="nombre">Descripcion del producto</label>
          <textarea class="tw-bg-transparent tw-border tw-rounded-md tw-p-3 tw-my-2" placeholder="Añade una descripcion"></textarea>
          <button @click="guardarProducto(), presentToast('top')"
            class="tw-bg-emerald-400 tw-text-white tw-w-full tw-my-4 tw-p-2 tw-font-bold tw-rounded-md">Confirmar</button> -->

    <ion-content class="modal-content">
    <div class="tw-flex tw-flex-col tw-gap-1 tw-justify-center tw-w-full tw-p-4" v-for="producto in productosDisponibles" :key="producto.id">

        <label>Nombre del producto: </label>
           <input v-model="producto.nombre" class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-outline-1 tw-rounded-md tw-p-3 tw-border" required type="text"
            placeholder="Añade un nombre">

        <label>Precio: </label>
          <input type="number" v-model="producto.precio" class="tw-w-full tw-border tw-my-2 tw-bg-white tw-text-black tw-outline-1 tw-rounded-md tw-p-3" >

        <label>Stock: </label><label for=""></label>
          <input type="number" v-model="producto.stock" class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-outline-1 tw-rounded-md tw-p-3 tw-border">

        <label>Descripcion: </label>
          <textarea v-model="producto.descripcion" class="tw-w-full tw-my-2 tw-border tw-bg-white tw-text-black tw-outline-1 tw-rounded-md tw-p-3"> </textarea>

        <button @click="actualizarDatosProductos(producto.id)" class="tw-bg-emerald-400 tw-text-white tw-w-full tw-my-4 tw-p-2 tw-font-bold tw-rounded-md">Cambiar</button>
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
  IonCheckbox,
  toastController,
  IonModal,
} from '@ionic/vue';
import { computed, onMounted, ref } from 'vue';
import type { Venta, Producto } from '@/models/types';
import { ahoraTijuana } from '@/utils/fechaTijuana';


const props = defineProps<{
  ventaExistente?: Venta
}>()

const emit = defineEmits<{ 'venta-actualizada': [] }>()

const cancel = () => modalController.dismiss(null, 'cancel');

const productosDisponibles = ref<any[]>([]);
const productosSeleccionados = ref<any[]>([]);
const notas = ref();
const total = ref();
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

  if((obtenerValoresDelProducto.nombre == '' || obtenerValoresDelProducto.nombre == undefined) || (obtenerValoresDelProducto.precio == 0 || obtenerValoresDelProducto.precio < 0 || obtenerValoresDelProducto.precio == undefined)){
    await toastNoneValue('top', '¡Error, no puedes dejar campos vacios!')
    return;
  }

  const enviarDatos = {
    nombre: obtenerValoresDelProducto.nombre,
    precio: Number(obtenerValoresDelProducto.precio),
    stock: Number(obtenerValoresDelProducto.stock),
    descripcion: obtenerValoresDelProducto.descripcion,
  }
  const response = await productoServiceDB.actualizarProducto(enviarDatos, idProducto);

  if(response.ok){    
    await actualizacionProducto('top', obtenerValoresDelProducto.nombre);
    editarProductos.value = false;
  }
}

async function inicializarVenta() { // Función que carga los productos de una venta en edicion y si no es asi solo carga los productos
  await cargarProductos();

  if (!props.ventaExistente) return; // Si no es una venta registrada no se metere nada al array de seleccionados, solo aplica para las ventas de edicion

  ventaActual = props.ventaExistente;

  const detalles = await ventaServicesDB.obtenerTodosLosDetallesVenta();

  for (const detalle of detalles) {
    if (ventaActual.id !== detalle.venta) continue;
    const producto = productosDisponibles.value.find(productoF => productoF.id === detalle.producto);
    if (producto) {
      productosSeleccionados.value.push({ producto, cantidad: detalle.cantidad, precioUnitario: detalle.precio_unitario ?? detalle.subtotal / detalle.cantidad }); // aqui rescata el precio unitario que tiene que ser guardado
    }
  }

}


onMounted(() => {
  void inicializarVenta();
})


const alternarProducto = (event: CustomEvent, producto: any) => {
  if (event.detail.checked) {
    productosSeleccionados.value.push({ producto, cantidad: 0, precioUnitario: producto.precio }) //ponerlos en la lista con valores default, precioUnitario tomara el valor default de producto.precio
  } else {
    productosSeleccionados.value = productosSeleccionados.value.filter(
      (item: any) => item.producto.id !== producto.id
    ) // remover y quedarse solo con los seleccionados
  }
};

const productoEstaSeleccionado = (producto: any) => {

  return productosSeleccionados.value.some(
    (item: any) => item.producto.id === producto.id
  )
}



const desmarcarCheckBox = (opcion: any) => {
  
  if (Number(opcion.cantidad) <= 0) {
    productosSeleccionados.value = productosSeleccionados.value.filter((value: any) => value.producto.id !== opcion.producto.id); // Tan reescribiendo el arreglo de los seleccionados si se detecta que la cantidad es igual o menor que 0 filtra los que no sean el producto actual quitandolos
  }
  return;
}

const productoBloqueado = (producto: any) => {
  const encontrado = productosSeleccionados.value.find(
    (item: any) => item.producto.id === producto.id
  )
  return encontrado ? encontrado.cantidad > 0 : false
}

async function guardarVenta() {

  if (productosSeleccionados.value.length == 0) {
    await toastNoneValue('top', '¡No se puede crear una venta sin productos seleccionados!');
    return;
  }
  
  if (productosSeleccionados.value.some(v => Number(v.cantidad) <= 0)) {

  await toastNoneValue('top', '¡No se pueden crear una venta con productos con cantidad vendida de 0!');
  
  return;
 }
  if (props.ventaExistente) { // 
    ventaActual = props.ventaExistente
    for (const opcion of productosSeleccionados.value.filter((value: any) => value.cantidad > 0)) {

      async function procesarBusquedaDetalle() {
        //Devuelve array

        const detalleExistente = await ventaServicesDB.buscarDetalleVenta(ventaActual.id, opcion.producto.id)

        if (detalleExistente.length > 0) {
          const detalle = detalleExistente[0];
          const precio = detalleExistente[0].precio_unitario ?? opcion.precioUnitario ?? detalle.subtotal / detalle.cantidad; // Rescatar el precio del detalle existente si viene de edicion

          const response = await ventaServicesDB.actualizarDetalleVenta(detalle.id, opcion.cantidad, precio * opcion.cantidad)
    if(response.ok) await toastActualizacionYCreacion('top', `La venta #${ventaActual.id} ha sido actualizada con éxito`);

        } else { // Esto tal vez eliminar
          await ventaServicesDB.insertarDetalleVenta({
            venta: ventaActual.id,
            producto: opcion.producto.id,
            cantidad: opcion.cantidad,
            subtotal: opcion.precioUnitario * opcion.cantidad,
            precio_unitario: opcion.precioUnitario 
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

      totalNuevaVenta += opcion.precioUnitario * opcion.cantidad
    }

    const response = await ventaServicesDB.actualizarTotalVenta(ventaActual.id, totalNuevaVenta);

    // if(response.ok) await toastActualizacionYCreacion('top', `La venta #${ventaActual.id} ha sido actualizada con éxito`);
  } else {
    // CREAR MODAL SI NO EXISTE
    buttonText = "Confirmar la venta";

    // const nuevoId = ventas.length > 0 ? (ventas[ventas.length - 1].id + 1) : 1;
    let totalNuevaVenta = 0;

    for (const opcion of productosSeleccionados.value) {
      totalNuevaVenta += opcion.precioUnitario * opcion.cantidad
    }

    let venta = await ventaServicesDB.insertarVenta({ total: totalNuevaVenta, notas: notas.value, fechaYHora: ahoraTijuana() })

    //Devuelve array

    let response =  null;

    for (const opcion of productosSeleccionados.value) {
      response = await ventaServicesDB.insertarDetalleVenta({
        venta: venta,
        producto: opcion.producto.id,
        cantidad: opcion.cantidad,
        subtotal: opcion.precioUnitario * opcion.cantidad,
        precio_unitario: opcion.precioUnitario
        
      })
    }

    if(response.ok) await toastActualizacionYCreacion('top', `La venta #${venta} ha sido creada con éxito`)
  }

  emit('venta-actualizada')
  modalController.dismiss(null, 'confirm')
}

function totalReactivo() {
    let total = 0;
    for (const opcion of productosSeleccionados.value) {
      total += opcion.precioUnitario * opcion.cantidad;
    } 

    if(total < 0) total = 0;
    return total;
}

const toastNoneValue = async (position: "top" | "middle" | "bottom", message:string) => {
  const toast = await toastController.create({
    message: message,
    duration: 3000,
    position: position,
    cssClass: 'error-toast'

  });

  await toast.present();
};

const toastActualizacionYCreacion = async (position: "top" | "middle" | "bottom", message: string) => {
  const toast = await toastController.create({
    message: message,
    duration: 3000,
    position: position,
    cssClass: 'successful-toast'
  });

  await toast.present();
};



const actualizacionProducto = async (position: "top" | "middle" | "bottom", message:string) => {
  const toast = await toastController.create({
    message: `¡El producto "${message}" ha sido actualizado con éxito!`,
    duration: 3000,
    position: position,
    cssClass: 'successful-toast'
  });

  await toast.present();
};
</script>
