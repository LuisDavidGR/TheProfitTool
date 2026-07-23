<template>
  <ion-header>
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button color="medium" @click="cancel">Cancel</ion-button>
      </ion-buttons>
      <ion-title>Modal</ion-title>
      <ion-buttons slot="end">
        <ion-button @click="confirm" :strong="true">Confirm</ion-button>
      </ion-buttons>
    </ion-toolbar>
  </ion-header>
  <ion-content class="ion-padding">

<div>Selecciona los materiales</div>
<select name="materiales" id="materiales" multiple size="4">
  <option value="react">React</option>
</select>

    <div class="tw-w-full tw-bg-white tw-mt-3 tw-text-black">
      <div>Generacion de inputs</div>
      <div v-if="materialesSeleccionados.length > 0">
        <div v-for="opcion in materialesSeleccionados" :key="opcion.material.id">
          <label>Cantidad comprada de {{ opcion.material.nombre }} - ${{ opcion.material.precio }}: </label>
          <input class="tw-bg-white" type="number" v-model="opcion.cantidad">
        </div>
      </div>
    </div>
  </ion-content>
</template>

<script setup lang="ts">

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonItem,
  IonInput,
  modalController,
  IonCheckbox
} from '@ionic/vue';
import { ref } from 'vue';

const cancel = () => modalController.dismiss(null, 'cancel');
const confirm = () => modalController.dismiss(name.value, 'confirm');


const materialesSeleccionados = ref<any[]>([]);

const alternarMaterial = (event: CustomEvent, producto: object) => {
  if (event.detail.checked) {
    materialesSeleccionados.value.push({ producto, cantidad: 0 })
  } else {
    materialesSeleccionados.value = materialesSeleccionados.value.filter(
      (item: any) => item.material.id !== material.id
    )
  }

// Wait 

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
  } else {
    const fechaFormateada: String = `${fechaActual.getFullYear()}-${fechaActual.getMonth() + 1}-${fechaActual.getDate()}`;
    const horaFormateada: String = `${fechaActual.getHours()}:${fechaActual.getMinutes()}`;
    ventas.push({ id: 3, total: 0, fecha: fechaFormateada, hora: horaFormateada })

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
};


</script>