<style scoped>
#materiales option {
  padding: 8px 10px;
}

#materiales option:active {
  /* gradient trick: Chrome/Android ignora background-color plano en <option> */
  background: linear-gradient(0deg, #0891b2 0%, #0891b2 100%);
  color: #ffffff;
  font-weight: 600;
}

#materiales option:checked {
  /* gradient trick: Chrome/Android ignora background-color plano en <option> */
  background: linear-gradient(0deg, #0891b2 0%, #0891b2 100%);
  color: #ffffff;
  font-weight: 600;
}
</style>

<template>
  <ion-header>
    <ion-toolbar class="modal-fullscreen-toolbar">
      <ion-buttons slot="start">
        <ion-button color="medium" @click="cancel">
        <svg class="tw-w-5 tw-h-5 tw-fill-white">
        <use xlink:href="/sprite.svg#icon-arrow-back"></use>
      </svg>
        </ion-button>
      </ion-buttons>
      <ion-title>Registrar compra</ion-title>
    </ion-toolbar>
  </ion-header>
  <ion-content class="modal-fullscreen-content ion-padding">
    <div class="tw-font-semibold tw-my-2 tw-text-black">Selecciona los materiales</div>

    <select
      class="tw-w-full tw-bg-white tw-outline-none tw-rounded-md shadow-aesthetic"
      name="materiales"
      id="materiales"
      @change="manejarSeleccion"
      multiple
    >
      <option
        class="tw-p-2 tw-bg-white tw-text-black"
        v-for="materia in materialesDisponibles"
        :key="materia.id"
        :value="materia.id"
        :selected="materialesSeleccionados.some((material) => material.id === materia.id)" 
      ><!--  Devolvera true si alguno de los materiales seleccionados e igual a uno de los materiales disponibles-->
        {{ materia.nombre }}  
      </option>
    </select>

    <button
      class="tw-my-4 tw-p-2 tw-w-full tw-bg-cyan-600 tw-rounded shadow-standard-bottom tw-text-md tw-font-extrabold"
      @click="editarMateriales = true"
    >
      Editar los materiales
    </button>

    <span class="tw-text-black tw-font-bold tw-text-lg">Total: ${{ totalReactivo() }}</span> 

    <div
      class="tw-w-full tw-p-3 tw-bg-white tw-mt-3 tw-text-black tw-rounded-md shadow-aesthetic"
    >
      <div class="tw-font-semibold tw-my-1">
        Por cada compra realizada, ingresa la cantidad
      </div>
      <div v-if="materialesSeleccionados.length > 0">
        <div v-for="opcion in materialesSeleccionados" :key="opcion.id">
          <label>Cantidad comprada de {{ opcion.nombre }} - ${{ opcion.costo_unitario }}: </label>
          <input
            class="tw-bg-white tw-w-full tw-p-3 tw-border"
            type="number"
            v-model="opcion.cantidad"
            @change="desmarcarSelectOption(opcion)"
          />
        </div>
        <label>Descripción: </label>

        <textarea
          class="tw-my-2 tw-bg-white tw-border tw-w-full tw-rounded-md tw-p-3"
          placeholder="Escribe una descripción (opcional)..."
          v-model="notas"
        ></textarea>
      </div>
    </div>

    <button
      class="tw-w-full tw-my-6 tw-p-2 tw-bg-emerald-400 tw-rounded-sm shadow-standard-bottom"
      @click="guardarCompra"
    >
      Confirmar compra
    </button>
  </ion-content>

  <ion-modal
    class="modal-component"
    :is-open="editarMateriales"
    @did-dismiss="editarMateriales = false"
  >
    <ion-header>
      <ion-toolbar class="toolbar-component">
        <ion-title> Editar productos </ion-title>
        <ion-buttons slot="end">
          <ion-button @click="editarMateriales = false"><svg class="tw-w-5 tw-h-5 tw-fill-white">
        <use xlink:href="/sprite.svg#icon-close"></use>
      </svg></ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="modal-content">
      <div
      ref="htmlElement"
        class="tw-flex tw-flex-col tw-gap-1 tw-justify-center tw-w-full tw-p-4"
        v-for="materia in materialesDisponibles"
        :key="materia.id"
      >
        <label>Nombre del producto: </label>
        <input
          v-model="materia.nombre"
          class="tw-w-full tw-my-2 tw-bg-white tw-text-black tw-outline-1 tw-rounded-md tw-p-3 tw-border"
          required
          type="text"
          placeholder="Añade un nombre"
        />

        <label>Precio: </label>
        <input
          type="number"
          v-model="materia.costo"
          class="tw-w-full tw-border tw-my-2 tw-bg-white tw-text-black tw-outline-1 tw-rounded-md tw-p-3"
        />

        <label>Descripcion: </label>
        <textarea
          v-model="materia.descripcion"
          class="tw-w-full tw-my-2 tw-border tw-bg-white tw-text-black tw-outline-1 tw-rounded-md tw-p-3"
        >
        </textarea>

        <button
          @click="actualizarDatosMateriales(materia.id)"
          class="tw-bg-emerald-400 tw-text-white tw-w-full tw-my-4 tw-p-2 tw-font-bold tw-rounded-md"
        >
          Cambiar
        </button>
      </div>
    </ion-content>
  </ion-modal>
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
  toastController,
  IonModal,
} from "@ionic/vue";
import { ventaServicesDB } from "@/services/ventaService";
import { ahoraTijuana, hoyTijuana } from "@/utils/fechaTijuana";

const emit = defineEmits<{ "compra-actualizada": [] }>();

const cancel = () => modalController.dismiss(null, "cancel");

const htmlElement = ref();

const materialesDisponibles = ref<any[]>([]);
const notas = ref();
let buttonText = "";
let compraActual: Compra;

const props = defineProps<{
  compraExistente?: Compra;
}>();

const editarMateriales = ref(false);

/* {
  id: number, nombre: string, costo:number, costo: number, cantidad: number, costo_unitario: number
}[] */
const materialesSeleccionados  = ref<any[]>([]);

async function cargarMateriales() {
  materialesDisponibles.value = await materiaServiceDB.obtenerTodos();
}

async function actualizarDatosMateriales(idMateria: number) {
  const obtenerValoresDeMateria = materialesDisponibles.value.find(
    (material: any) => material.id == idMateria
  );

  const enviarDatos = {
    nombre: obtenerValoresDeMateria.nombre,
    costo: obtenerValoresDeMateria.costo,
    descripcion: obtenerValoresDeMateria.descripcion,
  };

  const response = await materiaServiceDB.actualizarMateria(enviarDatos, idMateria);
  console.log("num", response);
  
  if (response.ok) {
    await actualizacionMateria("top", obtenerValoresDeMateria.nombre);
    editarMateriales.value = false;
  }
}

// await cargarMateriales();

async function inicializarCompra() {
  await cargarMateriales();
  if (!props.compraExistente) return;

  compraActual = props.compraExistente;
  console.log("compraAc", compraActual.id);

  const traerMaterialesSeleccionados = await compraServicesDB.obtenerLosMaterialesEnDetalle(
    compraActual.id
  );
  console.log("materiales", traerMaterialesSeleccionados);

  materialesSeleccionados.value = traerMaterialesSeleccionados.map((compra: any) => {
    return {
      id: compra.idMaterial,
      nombre: compra.nombreMaterial,
      costo: compra.costoMaterial,
      cantidad: compra.cantidadMaterial,
      costo_unitario: compra.costo_unitario ?? compra.subtotalMaterial / compra.cantidadMaterial,
      // disabled: true,
    };
  });

  const compra = await compraServicesDB.obtenerInformacionCompra(compraActual.id);

  notas.value = compra[0]?.notas ?? "";
}

onMounted(() => {
  void inicializarCompra();
});

const manejarSeleccion = (event: Event) => { // selecciona los materiales disponibles a los seleccionados
  const select = event.target as HTMLSelectElement;

  const bloqueados = materialesSeleccionados.value.filter((value:any)=> Number(value.cantidad) > 0).map((element:any)=> Number(element.id)); //Obtener las cantidades mayor a 0 y solo su id



  let seleccionados = Array.from(select.selectedOptions).map((opt) =>
    Number(opt.value)
  ); // Obtener las opciones seleccionadas

  const removidos = bloqueados.filter((element:any)=>!seleccionados.includes(element)); // Sacar los que no seran bloqueados 
  console.log("AAA",removidos);
  
  // DOM encargado de reconstruir
  if(removidos.length > 0){
    for(const option of Array.from(select.options)){
      if(removidos.includes(Number(option.value))) option.selected = true;
    }
    seleccionados = Array.from(select.selectedOptions).map((option:any)=> Number(option.value));
  }
  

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
        costo_unitario: materia.costo,
        // disabled: true
      });
    }
  }
};

async function guardarCompra() {
  if (materialesSeleccionados.value.length == 0) {
    await toastNoneValue("top");
    return;
  }
  if (materialesSeleccionados.value.some((value) => Number(value.cantidad) <= 0)) {
    await presentToast("top");
    return;
  }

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
            let costo = detalleExistente[0].costo_unitario ?? opcion.costo_unitario ?? detalleExistente[0].subtotal / opcion.cantidad;

         const response = await compraServicesDB.actualizarDetalleCompra(
            detalleExistente[0].id,
            opcion.cantidad,
            costo * opcion.cantidad
          );

          if(response.ok) await toastActualizacionYCreacion('top', `La compra #${compraActual.id} ha sido actualizada con éxito`);
          // la compra actual
        } else {
          await compraServicesDB.insertarDetalleDeCompra({
            compra: compraActual.id,
            materia: opcion.id,
            cantidad: opcion.cantidad,
            subtotal: opcion.costo_unitario * opcion.cantidad,
            costo_unitario: opcion.costo_unitario
          });
        }
      }
      await procesarBusquedaDetalle();
    }
    let totalSeleccionados = 0;

    // aqui poner esa validacion de comprar lbuscarLosDetallesDeLaCompraMaterialesos actuales, agarrar los detalles seleccionados y comrparlos con los que estan guardados en detalle

    // const idsDetalles = await compraServicesDB.buscarLosDetallesDeLaCompra(compraActual.id);
    const idsDetallesMateriales = await compraServicesDB.buscarLosDetallesDeLaCompraMateriales(
      compraActual.id
    );

    // const soloIdsDetalles = idsDetallesMateriales.map((item : any) => item.idDetalle);
    const soloIdsMateriales = idsDetallesMateriales.map((item: any) => item.idMaterial);

    const idSeleccionadosMateriales = materialesSeleccionados.value.map((m) => m.id);

    const faltantes = soloIdsMateriales.filter(
      (item: any) => !idSeleccionadosMateriales.includes(item)
    );

    const idDetallesFaltantes = await compraServicesDB.buscarDetallesPorMateriales(
      faltantes,
      compraActual.id
    );
    const mapeo = idDetallesFaltantes.map((item: any) => item.id);

    await compraServicesDB.eliminarDetalleCompra(mapeo);

    for (const element of materialesSeleccionados.value) {
      // con los que quedaron
      totalSeleccionados += element.costo_unitario * element.cantidad;
    }

    // compraActual.total = totalSeleccionados;

    const actualizacion = await compraServicesDB.actualizarTotalCompra(compraActual.id, totalSeleccionados);

    if(actualizacion.ok) await toastActualizacionYCreacion('top', `La compra #${compraActual.id} ha sido actualizada con éxito`);      

  } else {
    buttonText = "Confirmar la compra";

    // let nuevoId = compras.length > 0 ? (compras[compras.length - 1].id + 1) : 1;
    let totalSeleccionados = 0;
    for (const element of materialesSeleccionados.value) {
      totalSeleccionados += element.costo_unitario * element.cantidad;
    }

    const enviarDatosCompra = {
      total: totalSeleccionados,
      notas: notas.value,
      fechaYHora: ahoraTijuana(),
    };

    const compraID = await compraServicesDB.insertarCompra(enviarDatosCompra);

    let response = null;
    for (const opcion of materialesSeleccionados.value) {
      const subtotalCal: number = opcion.costo_unitario * opcion.cantidad;

      response = await compraServicesDB.insertarDetalleDeCompra({
        compra: compraID,
        materia: opcion.id,
        cantidad: opcion.cantidad,
        subtotal: subtotalCal,
        costo_unitario: opcion.costo_unitario
      });
    }

    if(response.ok) await toastActualizacionYCreacion('top', `La compra #${compraID} ha sido creada con éxito`);      
  }

  emit("compra-actualizada");
  modalController.dismiss(null, "confirm");
}


function totalReactivo(){
  let total = 0;
      for (const element of materialesSeleccionados.value) {
      total += element.costo_unitario * element.cantidad;
    }
    if(total < 0) total = 0;

  return total;
}

function desmarcarSelectOption(opcion:any){
  console.log("DES",opcion);
  
      if (Number(opcion.cantidad) <= 0) {
    materialesSeleccionados.value = materialesSeleccionados.value.filter((value: any) => value.id !== opcion.id);  // Tan reescribiendo el arreglo de los seleccionados si se detecta que la cantidad es igual o menor que 0 filtra los que no sean el producto actual quitandolos
  }
  return;
}


const toastActualizacionYCreacion = async (position: "top" | "middle" | "bottom", message: string) => {
  const toast = await toastController.create({
    message: message,
    duration: 3000,
    position: position,
    cssClass: 'successful-toast'
  });

  await toast.present();
};

const presentToast = async (position: "top" | "middle" | "bottom") => {
  const toast = await toastController.create({
    message: "¡No se puede crear una compra con materiales con cantidad de material de 0!",
    duration: 3000,
    position: position,
    cssClass: 'error-toast'
  });

  await toast.present();
};

const toastNoneValue = async (position: "top" | "middle" | "bottom") => {
  const toast = await toastController.create({
    message: "¡No se puede crear una compra sin materiales seleccionados!",
    duration: 3000,
    position: position,
    cssClass: 'error-toast'
  });

  await toast.present();
};

const actualizacionMateria = async (
  position: "top" | "middle" | "bottom",
  message: string
) => {
  const toast = await toastController.create({
    message: `¡La materia "${message}" ha sido actualizada correctamente!`,
    duration: 3000,
    position: position,
    cssClass: 'successful-toast'

  });

  await toast.present();
};
</script>
