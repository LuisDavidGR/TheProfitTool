<template>
  <div class="tw-flex-col  tw-items-center tw-bg-transparent tw-w-full" >
    <div class="tw-bg-red-600 tw-pl-3 tw-pr-3 tw-m-2 tw-rounded-md tw-p-1">
      <svg class="tw-w-5 tw-h-5 tw-fill-white">
        <use xlink:href="/sprite.svg#icon-cancel"></use>
      </svg>
    </div>
    <div class="tw-bg-blue-600 tw-pl-3 tw-pr-3 tw-m-2 tw-rounded-md tw-p-1 tw-cursor-pointer">
      <svg class="tw-w-5 tw-h-5 tw-fill-white">
        <use xlink:href="/sprite.svg#icon-edit"></use>
      </svg>
    </div>


    
  </div>
</template>

<script setup lang="ts">
import { modalController } from '@ionic/vue'
import CrearCompra from '../modal/CrearCompra.vue'

// const emit = defineEmits<{ 'compra-actualizada': [] }>()

// const props = defineProps<{ compra: any, materiales: any[] }>()

// const abrirEditar = async () => {
//   const modal = await modalController.create({
//     component: CrearCompra,
//     componentProps: {
//       compraExistente: props.compra
//     },
//     cssClass: 'modal-fullscreen'
//   })
//   modal.present()
//   const { role } = await modal.onWillDismiss()
//   if (role === 'confirm') {
//     emit('compra-actualizada')
//   }
// }
</script>
