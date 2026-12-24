<template>
  <div
    @click="abrirModal"
    expand="block"
    class="tw-bg-emerald-400 tw-text-white tw-flex-col tw-flex tw-justify-center tw-items-center tw-m-2 tw-rounded-md tw-cursor-pointer tw-h-56 tw-min-56 tw-max-h-56 tw-shadow-md tw-shadow-slate-200"
  >
    <svg class="tw-w-1/2 tw-h-16 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { modalController } from "@ionic/vue";
import CrearVenta from "../modal/CrearVenta.vue";
import { ventaServicesDB } from "@/services/ventaService.js";
// Evitar que se abra si ya hay una venta existente para esa fecha
const emit = defineEmits<{ "venta-creada": [] }>();
const fechaActual: Date = new Date();
import { toastController } from "@ionic/vue";
import { hoyTijuana } from "@/utils/fechaTijuana.js";

const abrirModal = async () => {
  const existe = await ventaServicesDB.buscarVentaEnLaMismaFecha(hoyTijuana());
  if (existe) {
    await presentToast("top");
    return;
  }

  const modal = await modalController.create({
    component: CrearVenta,
    cssClass: "modal-fullscreen",
  });

  modal.present();

  const { role } = await modal.onWillDismiss();

  if (role === "confirm") {
    emit("venta-creada");
  }
};

const presentToast = async (position: "top" | "middle" | "bottom") => {
  const toast = await toastController.create({
    message: "¡No se puede crear otra venta en el mismo dia. Intentalo mañana!",
    duration: 3000,
    position: position,
    cssClass: 'warning-toast'
  });

  await toast.present();
};
</script>
