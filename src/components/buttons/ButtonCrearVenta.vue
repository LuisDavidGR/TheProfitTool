<template>
  <div @click="abrirModal" expand="block" class="tw-bg-green-600 tw-text-white tw-flex-col tw-flex tw-justify-center tw-items-center tw-h-[85%] tw-m-2 tw-rounded-md tw-cursor-pointer">
    <svg class="tw-w-1/2 tw-h-6 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { modalController } from '@ionic/vue';
import CrearVenta from '../modal/CrearVenta.vue';

const emit = defineEmits<{ 'venta-creada': [] }>()

const abrirModal = async () => {
  const modal = await modalController.create({
    component: CrearVenta,
    cssClass: 'modal-fullscreen'
  });

  modal.present();

  const { role } = await modal.onWillDismiss();

  if (role === 'confirm') {
    emit('venta-creada')
  }
};
</script>
 