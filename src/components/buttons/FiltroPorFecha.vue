<style scoped>
.fecha-picker {
  display: block;
  width: 100%;
  color: inherit;
  text-align: center;
  padding: 0.5rem;
}

.fecha-picker::part(native) {
  width: 100%;
  min-height: 24px;
  padding: 0;
  background: transparent;
  color: inherit;
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  text-align: center;
}
</style>

<template>
  <div class="tw-flex tw-flex-col tw-justify-center tw-items-center">

    <div class="tw-text-black tw-font-bold tw-w-5/6 tw-mb-2">
    
    <span class="tw-self-start">Filtros</span>
    </div>

    <div
      class="tw-flex tw-gap-4 tw-justify-center tw-items-center tw-w-5/6 tw-mb-4 tw-bg-white tw-shadow-md tw-text-black tw-rounded-md"
    >
      <!--     <input class="tw-bg-sky-700 tw-w-full tw-p-2 tw-rounded-md tw-text-white tw-text-center" placeholder="Filtra por fecha"/> -->

      <ion-datetime-button
        class="fecha-picker"
        :datetime="pickerId"
      ></ion-datetime-button>

      <ion-popover :keep-contents-mounted="true">
        <ion-datetime
          :id="pickerId"
          show-clear-button
          clear-text="Limpiar"
          presentation="date"
          locale="es-ES"
          :first-day-of-week="1"
          done-text="Aceptar"
          cancel-text="Cancelar"
          v-model="fechaInicio"
          :format-options="formatoDeFecha"
          @ion-change="enCambioDeLaFecha($event)"
        ></ion-datetime>
      </ion-popover>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  IonButtons,
  IonButton,
  IonModal,
  IonHeader,
  IonContent,
  IonToolbar,
  IonTitle,
  IonPage,
  toastController,
  IonDatetime,
  IonDatetimeButton,
  IonPopover,
  
} from "@ionic/vue";
import { ref, useId } from "vue";
import type { FormatOptions } from '@ionic/core';
const fechaInicio = ref();

const pickerId = useId();

const emit = defineEmits<{ (e: 'cambio-fecha', rango: any): void }>();

/* const desde = ref<string>();
const hasta = ref<string>();
 */


const formatoDeFecha : FormatOptions = {
  date: {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  },
  time: {},
};
console.log(fechaInicio);

function enCambioDeLaFecha(event:any) {
    const fechaFormateada = Array.isArray(event.detail.value) ? event.detail.value[0] : event.detail.value

   emit('cambio-fecha', {
    fecha: fechaFormateada ?  String(fechaFormateada).slice(0,10) : undefined,
  })
    console.log(event.detail.value);


}


</script>
