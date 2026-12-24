<template>
  <div @click="openModal" expand="block" class="tw-bg-emerald-400 tw-text-white tw-font-extrabold tw-flex-col tw-flex tw-justify-center tw-items-center tw-h-[85%] tw-m-2 tw-rounded-md tw-cursor-pointer tw-py-2 tw-shadow-md tw-shadow-slate-200">
    Registra las compras que se hicieron
  </div>
</template>

<script setup lang="ts">
import { modalController } from '@ionic/vue';
import CrearCompra from "../modal/CrearCompra.vue"
import { compraServicesDB } from '@/services/compraService.js';
import { hoyTijuana } from '@/utils/fechaTijuana.js';
import { toastController } from "@ionic/vue";

const emit = defineEmits<{ 'compra-creada': [] }>()


  const openModal = async () => {
      const existe = await compraServicesDB.buscarCompraEnLaMismaFecha(hoyTijuana());
  if (existe) {
    await presentToast("top");
    return;
  }

    const modal = await modalController.create({
      component: CrearCompra,
      cssClass: 'modal-fullscreen'
    });

    modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {
	    emit('compra-creada')
    }
  };


const presentToast = async (position: "top" | "middle" | "bottom") => {
  const toast = await toastController.create({
    message: "¡No se puede crear otra compra en el mismo dia. Intentalo mañana!",
    duration: 3000,
    position: position,
    cssClass: 'warning-toast'
  });

  await toast.present();
};
</script>
