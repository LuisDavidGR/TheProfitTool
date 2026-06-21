

<template>
  <div @click="openModal" expand="block" class="tw-bg-green-600 tw-text-white tw-flex-col tw-flex tw-justify-center tw-items-center tw-h-[85%] tw-m-2 tw-rounded-md tw-cursor-pointer">
    <!-- Asegúrate de darles un color con fill-current si usas Tailwind -->
    <svg class="tw-w-1/2 tw-h-6 tw-fill-current">
      <use xlink:href="/sprite.svg#icon-add"></use>
    </svg>
  </div>

    
</template>

<script setup lang="ts">
  import { IonButton, IonContent, IonPage, IonHeader, IonToolbar, IonTitle, modalController } from '@ionic/vue';
  import CreateSell from '../modal/CreateSell.vue';
  import { ref } from 'vue';

  const message = ref('This modal example uses the modalController to present and dismiss modals.');

const emit = defineEmits<{'venta-creada':[dato?:any]}>()


  const openModal = async () => {
    const modal = await modalController.create({
      component: CreateSell,
      cssClass: 'modal-fullscreen'
    });

    modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      message.value = `Hello, ${data}!`;
	emit('venta-creada')
    }
  };
 
</script>
