<template>
  <ion-header>
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button color="medium" @click="cancel"><-</ion-button>
      </ion-buttons>
      <ion-title>Registrar compra</ion-title>
    </ion-toolbar>
  </ion-header>
  <ion-content class="ion-padding">

    <div class="tw-font-semibold tw-my-2">Selecciona los materiales</div>

    <select class="tw-w-full" name="materiales" id="materiales" @change="manejarSeleccion" multiple>
      <option class="tw-p-2" v-for="materia in materialesDisponibles" :key="materia.id" :value="materia.id">
        {{ materia.nombre }}
      </option>
    </select>

    <div class="tw-w-full tw-p-3 tw-bg-white tw-mt-3 tw-text-black tw-rounded-lg">
      <div class="tw-font-semibold tw-my-1">Por cada compra realizada, ingresa la cantidad</div>
      <div v-if="materialesSeleccionados.length > 0">
        <div v-for="opcion in materialesSeleccionados" :key="opcion.material.id">
          <label>Cantidad comprada de {{ opcion.material.nombre }} - ${{ opcion.material.costo }}: </label>
          <input class="tw-bg-white tw-w-full" type="number" v-model="opcion.cantidad">
        </div>
      </div>
    </div>

    <button class="tw-w-full tw-mt-3 tw-p-2 tw-bg-green-400 tw-rounded-lg" @click="guardarCompra">Confirmar compra</button>

  </ion-content>
</template>

<script setup lang="ts">
import { materiaService } from '@/services/materiaService';
import type { Compra } from '@/models/types';
import { compras, detallesCompra, compraServices } from '@/services/compraService';
import { ref } from 'vue';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, modalController } from '@ionic/vue';

const emit = defineEmits<{ 'compra-actualizada': [] }>()

const cancel = () => modalController.dismiss(null, 'cancel');

const materialesDisponibles = ref<any[]>([])
const fechaActual: Date = new Date();

const props = defineProps<{
  compraExistente?: Compra
}>()

let compraActual: Compra

const materialesSeleccionados = ref<any[]>([]);

async function cargarMateriales() {
  materialesDisponibles.value = await materiaService.obtenerTodos()
}

cargarMateriales()

const manejarSeleccion = (event: Event) => {
  const select = event.target as HTMLSelectElement
  const seleccionados = Array.from(select.selectedOptions).map(opt => Number(opt.value))

  const cantidadesExistentes: Record<number, number> = {}
  for (const item of materialesSeleccionados.value) {
    cantidadesExistentes[item.material.id] = item.cantidad
  }

  materialesSeleccionados.value = []

  for (const materia of materialesDisponibles.value) {
    if (seleccionados.includes(materia.id)) {
      materialesSeleccionados.value.push({
        material: materia,
        cantidad: cantidadesExistentes[materia.id] ?? 0
      })
    }
  }
}

if (props.compraExistente) {
  compraActual = props.compraExistente
  compraServices.obtenerTodos().then(detalles => {
    for (const detalle of detalles) {
      if (compraActual.id === detalle.compra.id) {
        materialesSeleccionados.value.push({ material: detalle.materia, cantidad: detalle.cantidad });
      }
    }
  })
}

const guardarCompra = () => {
  if (props.compraExistente) {
    compraActual = props.compraExistente
    for (const opcion of materialesSeleccionados.value) {
      const detalleExistente = detallesCompra.find(
        (d: any) => d.compra.id === compraActual.id && d.materia.id === opcion.material.id
      )
      if (detalleExistente) {
        detalleExistente.cantidad = opcion.cantidad
        detalleExistente.subtotal = opcion.material.costo * opcion.cantidad

      } else {
        detallesCompra.push({
          compra: compraActual,
          materia: opcion.material,
          cantidad: opcion.cantidad,
          subtotal: opcion.material.costo * opcion.cantidad
        })
      }
    }
    let totalSeleccionados = 0;

            for (const element of materialesSeleccionados.value) {
        totalSeleccionados += element.material.costo * element.cantidad
    }

        compraActual.total = totalSeleccionados; 
  } else {
    const fechaFormateada: string = `${fechaActual.getFullYear()}-${fechaActual.getMonth() + 1}-${fechaActual.getDate()}`;
    const horaFormateada: string = `${fechaActual.getHours()}:${fechaActual.getMinutes()}`;

    let nuevoId = compras.length > 0 ? (compras[compras.length - 1].id + 1) : 1;
    let totalSeleccionados = 0;
    for (const element of materialesSeleccionados.value) {
        totalSeleccionados += element.material.costo * element.cantidad
    }

    compras.push({ id: nuevoId, total: totalSeleccionados, fecha: fechaFormateada, hora: horaFormateada })

    for (const opcion of materialesSeleccionados.value) {
      const subtotalCal: number = opcion.material.costo * opcion.cantidad
      detallesCompra.push({
        compra: compras[compras.length - 1],
        materia: opcion.material,
        cantidad: opcion.cantidad,
        subtotal: subtotalCal
      })
    }
  }

  emit('compra-actualizada')
  modalController.dismiss(null, 'confirm')
};
</script>
