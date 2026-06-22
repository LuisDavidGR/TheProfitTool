<style></style>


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

    <div class="tw-bg-white tw-w-full tw-mt-4">
      <div class="tw-grid tw-grid-cols-2 tw-gap-1 tw-text-black">
        <div class="tw-p-3" v-for="producto in recorrer" :key="producto.id"> <ion-checkbox :disabled="bloquear(producto)" :checked="productoEstaSeleccionado(producto)" justify="space-between" @ion-change="(event)=>manejarCambio(event, producto)">{{ producto.nombre }}</ion-checkbox></div>
      </div>
    </div>



    <div class="tw-w-full tw-bg-white tw-mt-3 tw-text-black">
      <div>Generacion de inputs</div>

      <div v-if="opcionesSeleccionadas.length > 0">
      <div v-for="input in opcionesSeleccionadas">
        <label>Cantidad vendido de {{ input.productoId.nombre }} - ${{ input.productoId.precio }}: </label><input class="tw-bg-white" type="number" v-model="input.cantidad">
      </div>
		
      </div>
			
    </div>
	<!-- Simple button-->

	<button class="tw-p-2 tw-bg-green-400 tw-rounded" @click="confirmar">Confirmar venta</button>

  </ion-content>
</template>

<script setup lang="ts">
import { productoService } from '@/services/productoServices';
import { detalleVenta,venta } from '@/services/ventaServices'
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



const fecha: Date = new Date();
const name = ref();

const props = defineProps<{
  ventaExistente?: Venta  // opcional — si no llega, es venta nueva
}>()

const cancel = () => modalController.dismiss(null, 'cancel');
const confirm = () => modalController.dismiss(name.value, 'confirm');
  let recorrer: any  = ref([])
  async function procesar() {
   recorrer.value = await productoService.obtenerTodos()
  }

  procesar()
const emit = defineEmits<{ 'venta-actualizada': [] }>()
emit('venta-actualizada')

const opcionesSeleccionadas = ref<object[]>([]);

const manejarCambio = (event: CustomEvent, productoId: object) => {
  console.log('Valor cambiado:', event.detail.value);
  console.log('Checked:', event.detail.checked);
  console.log('Array actual:', opcionesSeleccionadas.value);

  if(event.detail.checked){
		opcionesSeleccionadas.value.push({productoId, cantidad:0})

  } else {
opcionesSeleccionadas.value = opcionesSeleccionadas.value.filter(
  item => item.productoId.id !== productoId.id
)
  }
};

const productoEstaSeleccionado = (producto: any) => {
  return opcionesSeleccionadas.value.some(
    (item: any) => item.productoId.id === producto.id
  )
}

let ventaActual: Venta

if (props.ventaExistente){
ventaActual = props.ventaExistente
		for(const products of detalleVenta){
			if(ventaActual.id ===  products.venta.id){
				products.producto.id;
				opcionesSeleccionadas.value.push({productoId: products.producto, cantidad: products.cantidad});
			}

		}	
	}


const bloquear = (producto: any) => {
  const encontrado = opcionesSeleccionadas.value.find(
    (item: any) => item.productoId.id === producto.id
  )
  return encontrado ? encontrado.cantidad > 0 : false
}

// IF PARA MOSTRAR INFORMACION ADICIONAL COMO MOSTRAR OTROS HTML, TAMBIEN IGUALAR LOS VALORES DEL OBJETO CON EL INPUT PARA ACTUALIZAR SERIA DE DETALLE VENTA



const confirmar = () => {



  if (props.ventaExistente) {
  ventaActual = props.ventaExistente
  for (const item of opcionesSeleccionadas.value) {
    const existente = detalleVenta.find(
      (d: any) => d.venta.id === ventaActual.id && d.producto.id === item.productoId.id
    )
    if (existente) {
      existente.cantidad = item.cantidad
      existente.subtotal = item.productoId.precio * item.cantidad
      
  } else {
	  detalleVenta.push({venta: ventaActual, producto: item.productoId, cantidad: item.cantidad, subtotal:item.productoId.precio * item.cantidad})

  }
  }
} else {
const fechaObtenida: String = `${fecha.getFullYear()}-${fecha.getMonth()}-${fecha.getDay()}`;

const horaObtenida: String = `${fecha.getHours()}:${fecha.getMinutes()}`;
venta.push({id:3, total: 0, fecha:fechaObtenida, hora:horaObtenida})



	for(const proxVenta of opcionesSeleccionadas.value){
const subtotalCal: number = proxVenta.productoId.precio * proxVenta.cantidad
	detalleVenta.push({venta: venta[2], producto: proxVenta.productoId, cantidad: proxVenta.cantidad, subtotal: subtotalCal})
};
}

	



}

</script>
