<template>
  <ion-header>
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-button color="medium" @click="cancel">x</ion-button>
      </ion-buttons>
      <ion-title>Registrar compra</ion-title>
    </ion-toolbar>
  </ion-header>
  <ion-content class="ion-padding">
    <div class="tw-font-semibold tw-my-2">Selecciona los materiales</div>

    <select class="tw-w-full" name="materiales" id="materiales" @change="manejarSeleccion" multiple>
      <option class="tw-p-2" v-for="materia in materialesDisponibles" :key="materia.id" :value="materia.id"
        :selected="materialesSeleccionados.some(material => material.id === materia.id)">
        {{ materia.nombre }}
      </option>
    </select>

    <div class="tw-w-full tw-p-3 tw-bg-white tw-mt-3 tw-text-black tw-rounded-lg">
      <div class="tw-font-semibold tw-my-1">
        Por cada compra realizada, ingresa la cantidad
      </div>
      <div v-if="materialesSeleccionados.length > 0">
        <div v-for="opcion in materialesSeleccionados" :key="opcion.id">
          <label>Cantidad comprada de {{ opcion.nombre }} - ${{
            opcion.costo
          }}:
          </label>
          <input class="tw-bg-white tw-w-full tw-p-3" type="number" v-model="opcion.cantidad" />
        </div>
          <label>Descripción: </label>

          <textarea  class="tw-my-2 tw-bg-white tw-border tw-w-full tw-rounded-md tw-p-3" placeholder="Escribe una descripción (opcional)..." v-model="notas"></textarea>

      </div>
    </div>

    <button class="tw-w-full tw-mt-3 tw-p-2 tw-bg-green-400 tw-rounded-lg" @click="guardarCompra">
      Confirmar compra
    </button>
  </ion-content>
</template>

<script setup lang="ts">
import { materiaServiceDB } from "@/services/materiaService";
import type { Compra } from "@/models/types";
import {
  compraServicesDB /* compras, detallesCompra, compraServices  */,
} from "@/services/compraService";
import { onMounted, ref } from "vue";
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  modalController,
} from "@ionic/vue";
import { ventaServicesDB } from "@/services/ventaService";

const emit = defineEmits<{ "compra-actualizada": [] }>();

const cancel = () => modalController.dismiss(null, "cancel");

const materialesDisponibles = ref<any[]>([]);
const fechaActual: Date = new Date();
const notas = ref();
let buttonText = "";
let compraActual: Compra;

const props = defineProps<{
  compraExistente?: Compra;
}>();


const materialesSeleccionados = ref<any[]>([]);

async function cargarMateriales() {
  materialesDisponibles.value = await materiaServiceDB.obtenerTodos();
}

// await cargarMateriales();

async function inicializarCompra() {
  await cargarMateriales();
  if (!props.compraExistente) return;

  compraActual = props.compraExistente;
  console.log("compraAc",compraActual.id);
  
  const traerMaterialesSeleccionados = await compraServicesDB.obtenerLosMaterialesEnDetalle(compraActual.id);
  console.log("materiales",traerMaterialesSeleccionados);
  
  materialesSeleccionados.value = traerMaterialesSeleccionados.map((compra: any) => {
    return {
      id: compra.idMaterial,
      nombre: compra.nombreMaterial,
      costo: compra.costoMaterial,
      cantidad: compra.cantidadMaterial
    }
  });

  const compra = await compraServicesDB.obtenerInformacionCompra(compraActual.id);

  notas.value = compra[0]?.notas ?? '';
}

onMounted(() => {
  void inicializarCompra();
})


const manejarSeleccion = (event: Event) => {
  const select = event.target as HTMLSelectElement;
  const seleccionados = Array.from(select.selectedOptions).map((opt) =>
    Number(opt.value)
  );

  const cantidadesExistentes: Record<number, number> = {};
  for (const item of materialesSeleccionados.value) {
    cantidadesExistentes[item.id] = item.cantidad;
  }

  materialesSeleccionados.value = [];

  for (const materia of materialesDisponibles.value) {
    if (seleccionados.includes(materia.id)) {
      materialesSeleccionados.value.push({
        id: materia.id,
        nombre: materia.nombre,
        costo: materia.costo,
        cantidad: cantidadesExistentes[materia.id] ?? 0,
      });
    }
  }
};



async function guardarCompra() {

  if (materialesSeleccionados.value.length == 0) return;

  if (props.compraExistente) {
    buttonText = "Edita la compra";
    
    compraActual = props.compraExistente;

    for (const opcion of materialesSeleccionados.value) {
      async function procesarBusquedaDetalle() {
        const detalleExistente = await compraServicesDB.buscarDetalleCompra(
          compraActual.id,
          opcion.id
        );
        if (detalleExistente.length > 0) {
          await compraServicesDB.actualizarDetalleCompra(
            detalleExistente[0].id,
            opcion.cantidad,
            opcion.costo * opcion.cantidad
          );

          // la compra actual
        } else {
          await compraServicesDB.insertarDetalleDeCompra({
            compra: compraActual.id,
            materia: opcion.id,
            cantidad: opcion.cantidad,
            subtotal: opcion.costo * opcion.cantidad,
          });
        }
      }
      await procesarBusquedaDetalle();
    }
    let totalSeleccionados = 0;

    // aqui poner esa validacion de comprar lbuscarLosDetallesDeLaCompraMaterialesos actuales, agarrar los detalles seleccionados y comrparlos con los que estan guardados en detalle

    // const idsDetalles = await compraServicesDB.buscarLosDetallesDeLaCompra(compraActual.id);
    const idsDetallesMateriales = await compraServicesDB.buscarLosDetallesDeLaCompraMateriales(compraActual.id);

    // const soloIdsDetalles = idsDetallesMateriales.map((item : any) => item.idDetalle);
    const soloIdsMateriales = idsDetallesMateriales.map((item: any) => item.idMaterial);

    const idSeleccionadosMateriales = materialesSeleccionados.value.map(m => m.id);

    const faltantes = soloIdsMateriales.filter((item: any) => !idSeleccionadosMateriales.includes(item));

    const idDetallesFaltantes = await compraServicesDB.buscarDetallesPorMateriales(faltantes, compraActual.id);
    const mapeo = idDetallesFaltantes.map((item: any) => item.id);

    await compraServicesDB.eliminarDetalleCompra(mapeo);

    for (const element of materialesSeleccionados.value) { // con los que quedaron
      totalSeleccionados += element.costo * element.cantidad;
    }

    // compraActual.total = totalSeleccionados;

    await compraServicesDB.actualizarTotalCompra(compraActual.id, totalSeleccionados);
  } else {
    buttonText = "Confirmar la compra";

    // let nuevoId = compras.length > 0 ? (compras[compras.length - 1].id + 1) : 1;
    let totalSeleccionados = 0;
    for (const element of materialesSeleccionados.value) {
      totalSeleccionados += element.costo * element.cantidad;
    }

    const enviarDatosCompra = {
      total: totalSeleccionados,
      notas: notas.value,
      fechaYHora: fechaActual.toISOString(),
    };

    const compraID = await compraServicesDB.insertarCompra(enviarDatosCompra);

    for (const opcion of materialesSeleccionados.value) {
      const subtotalCal: number = opcion.costo * opcion.cantidad;

      await compraServicesDB.insertarDetalleDeCompra({
        compra: compraID,
        materia: opcion.id,
        cantidad: opcion.cantidad,
        subtotal: subtotalCal,
      });
    }
  }

  emit("compra-actualizada");
  modalController.dismiss(null, "confirm");
}
</script>
