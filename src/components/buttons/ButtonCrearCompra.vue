<template>
  <div @click="openModal" expand="block" class="tw-bg-green-600 tw-text-white tw-flex-col tw-flex tw-justify-center tw-items-center tw-h-[85%] tw-m-2 tw-rounded-md tw-cursor-pointer tw-py-2">
    Registra las compras que se hicieron
  </div>
</template>

<script setup lang="ts">
import { modalController } from '@ionic/vue';
import CrearCompra from "../modal/CrearCompra.vue"

const emit = defineEmits<{ 'compra-creada': [] }>()


  const openModal = async () => {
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
</script>
