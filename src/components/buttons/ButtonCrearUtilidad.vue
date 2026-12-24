<style scoped>
.fecha-picker {
  display: block;
  width: 100%;
  color: inherit;
}

.fecha-picker::part(native) {
  width: 100%;
  min-height: 24px;
  margin: 0;
  box-sizing: border-box;
  padding: inherit;
  border: 0;
  border-radius: inherit;
  background: inherit;
  color: inherit;
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  text-align: left;
  justify-content: flex-start;
}
</style>

<template>
  <div
    id="open-modal-utilidad"
    class="tw-bg-emerald-400 tw-rounded-md tw-text-base tw-p-1 tw-pl-4 tw-pr-4 tw-text-white tw-shadow-md tw-cursor-pointer hover:tw-bg-emerald-600"
  >
    <svg class="tw-w-4 tw-h-4 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>

    <ion-modal class="modal-component" ref="modal" trigger="open-modal-utilidad">
      <IonPage>
        <ion-header>
          <ion-toolbar class="toolbar-component">
            <ion-title>Crear una utilidad</ion-title>
            <ion-buttons slot="end">
              <ion-button @click="dismiss()">X</ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>
        <ion-content class="modal-content">
          <div class="tw-p-4 tw-flex tw-flex-col tw-gap-1 tw-justify-center tw-w-full">
            <label>Fecha inicio</label>
            <ion-datetime-button
              class="fecha-picker tw-bg-white tw-text-black tw-rounded-md tw-p-2 tw-my-2 tw-border"
              datetime="fecha-inicio-utilidad-picker"
            ></ion-datetime-button>

            <ion-popover :keep-contents-mounted="true">
              <ion-datetime
                id="fecha-inicio-utilidad-picker"
                presentation="date"
                locale="es-ES"
                :first-day-of-week="1"
                done-text="Aceptar"
                cancel-text="Cancelar"
                v-model="fechaInicioUtilidad"
              ></ion-datetime>
            </ion-popover>

            <label>Fecha fin</label>
            <ion-datetime-button
              class="fecha-picker tw-bg-white tw-text-black tw-rounded-md tw-p-2 tw-my-2 tw-border"
              datetime="fecha-fin-picker"
            ></ion-datetime-button>

            <ion-popover :keep-contents-mounted="true">
              <ion-datetime
                id="fecha-fin-picker"
                presentation="date"
                locale="es-ES"
                :first-day-of-week="1"
                done-text="Aceptar"
                cancel-text="Cancelar"
                v-model="fechaFin"
              ></ion-datetime>
            </ion-popover>

            <label for="total-ventas">Total de ventas</label>
            <input
              class="tw-bg-transparent tw-my-2 tw-bg-white tw-text-black tw-rounded-md tw-p-3 tw-border"
              type="text"
              name="total-ventas"
              id="total-ventas"
              readonly
              v-model="totalVentas"
              placeholder="El total se mostrará una vez se calcule"
            />

            <label for="total-compras">Total de compras</label>
            <input
              class="tw-bg-transparent tw-my-2 tw-bg-white tw-text-black tw-rounded-md tw-p-3 tw-border"
              type="text"
              name="total-compras"
              id="total-compras"
              readonly
              v-model="totalCompras"
              placeholder="El total se mostrará una vez se calcule"
            />

            <label for="utilidad">Utilidad</label>
            <input
              class="tw-bg-transparent tw-my-2 tw-bg-white tw-text-black tw-rounded-md tw-p-3 tw-border"
              type="text"
              name="utilidad"
              id="utilidad"
              readonly
              v-model="utilidad"
              placeholder="La utilidad se mostrará una vez se calcule"
            />

            <label for="margen">Margen</label>
            <input
              class="tw-bg-transparent tw-my-2 tw-bg-white tw-text-black tw-rounded-md tw-p-3 tw-border"
              type="text"
              name="margen"
              id="margen"
              readonly
              :value="margenMostrado"
              placeholder="El margen se mostrará una vez se calcule"
            />
            <button
              @click="calcularUtilidades()"
              class="tw-bg-emerald-400 tw-my-2 tw-text-white tw-p-3 tw-font-bold tw-rounded-md tw-border"
            >
              Calcular
            </button>

            <button
              id="confirmarBoton"
              @click="crearUtilidad()"
              class="tw-bg-emerald-400 tw-mb-2 tw-text-white tw-p-3 tw-font-bold tw-rounded-md tw-border"
            >
              Confirmar
            </button>
          </div>
        </ion-content>
      </IonPage>
    </ion-modal>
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
import { computed, ref } from "vue";
import { /*  utilidadService, */ utilidadServiceDB } from "@/services/utilidadService";
import { compraServicesDB } from "@/services/compraService";
import { ventaServicesDB } from "@/services/ventaService";
import { UtilidadPeriodo } from "@/models/types";
import { soloFecha } from "@/utils/soloFecha";
import { hoyTijuana } from "@/utils/fechaTijuana";

const modal = ref();
const dismiss = () => modal.value.$el.dismiss();
const emit = defineEmits<{ "utilidad-creada": [] }>();

const ventasEnRangoDeFechas = ref<any[]>([]);
const comprasEnRangoDeFechas = ref<any[]>([]);
const datosListos = ref(false);


const ventasDisponibles = ref<any[]>([]);
const comprasDisponibles = ref<any[]>([]);

const fechaInicioUtilidad = ref(hoyTijuana());
const fechaFin = ref(hoyTijuana());
const utilidad = ref();
const margen = ref();
const totalVentas = ref();
const totalCompras = ref();

const margenMostrado = computed(() => {
  const valor = Number(margen.value);
  return margen.value === undefined || margen.value === null || margen.value === '' || !Number.isFinite(valor)
    ? ''
    : `${valor.toFixed(2)}%`;
});

(async function cargarDatos(): Promise<void> {
  const [ventas, compras] = await Promise.all([
    ventaServicesDB.obtenerTodosLasVentas(),
    compraServicesDB.obtenerTodasLasCompras(),
  ]);
  ventasDisponibles.value = ventas;
  comprasDisponibles.value = compras;
  datosListos.value = true;
  
})();



const calcularUtilidades = () => {
  const inicio = soloFecha(fechaInicioUtilidad.value);
  const fin = soloFecha(fechaFin.value);

  if (!datosListos.value || !inicio || !fin || inicio > fin) {
    errorToast("top", "La fecha de inicio es superior a la fecha de fin del periodo a calcular. Selecciona una fecha de inicio anterior a la de fin");
    return;
  }

   ventasEnRangoDeFechas.value = ventasDisponibles.value.filter(
    (v) => soloFecha(v.fechaYHora) >= inicio && soloFecha(v.fechaYHora) <= fin
  );

   comprasEnRangoDeFechas.value = comprasDisponibles.value.filter(
    (c) => soloFecha(c.fechaYHora) >= inicio && soloFecha(c.fechaYHora) <= fin
  );

  totalVentas.value = ventasEnRangoDeFechas.value.reduce((suma, v) => suma + v.total, 0);
  totalCompras.value = comprasEnRangoDeFechas.value.reduce((suma, c) => suma + c.total, 0);

  const utilidadCalc = totalVentas.value - totalCompras.value;
  const margenCalc = totalVentas.value > 0 ? (utilidadCalc / totalVentas.value) * 100 : 0;

  utilidad.value = utilidadCalc;
  margen.value = Number(margenCalc.toFixed(2));
};

async function crearUtilidad(): Promise<void> {
  if (
    totalVentas.value === undefined ||
    totalCompras.value === undefined ||
    margen.value === undefined ||
    utilidad.value === undefined ||
    !fechaInicioUtilidad.value ||
    !fechaFin.value
  ) {
    errorToast("top", "¡Error, no se ha seleccionado una fecha de inicio o fecha de fin del periodo a calcular. Selecciona las fechas!");
    return;
  }

    if (
      totalVentas.value == 0 &&
      totalCompras.value == 0 &&
      margen.value == 0 &&
      utilidad.value == 0
    ) {
      calculaToast("top");
      return;
    } 
      const obtenerIdVentas = ventasEnRangoDeFechas.value.map((venta: any) => {
        return venta.id;
      });
      const obtenerIdCompras = comprasEnRangoDeFechas.value.map((compra: any) => {
        return compra.id;
      });

      const enviarDatosUtilidad: Omit<UtilidadPeriodo, 'id'> = {
        venta: JSON.stringify(obtenerIdVentas),
        compra: JSON.stringify(obtenerIdCompras),
        fechaInicio: soloFecha(fechaInicioUtilidad.value),
        fechaFin: soloFecha(fechaFin.value),
        totalVentas: totalVentas.value,
        totalCompras: totalCompras.value,
        utilidad: utilidad.value,
        margen: Number(margen.value),
        fechaCreacion: hoyTijuana(),
      };

      await utilidadServiceDB.ingresarUtilidad(enviarDatosUtilidad);
      presentToast("top");
      dismiss();
      emit("utilidad-creada");
}

const presentToast = async (position: "top" | "middle" | "bottom") => {
  const toast = await toastController.create({
    message: "¡Utilidad creada con exito!",
    duration: 3000,
    position: position,
    cssClass: 'successful-toast'
  });

  await toast.present();
};

const errorToast = async (position: "top" | "middle" | "bottom", message: string) => {
  const toast = await toastController.create({
    message: message,
    duration: 3000,
    position: position,
    cssClass: 'error-toast'
  });

  await toast.present();
};

const eligeFecha = async (position: "top" | "middle" | "bottom") => {
  const toast = await toastController.create({
    message: "¡Selecciona un rango de fechas de inicio y fin!",
    duration: 3000,
    position: position,
    cssClass: 'warning-toast'
  });

  await toast.present();
};

const calculaToast = async (position: "top" | "middle" | "bottom") => {
  const toast = await toastController.create({
    message: "¡Hay campos con ceros (0), no hay ventas o compras en este periodo, intenta establecer otro rango de fechas!",
    duration: 3000,
    position: position,
    cssClass: 'warning-toast'
  });

  await toast.present();
};
</script>
