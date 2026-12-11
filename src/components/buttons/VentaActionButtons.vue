<template>
    <div class="tw-flex tw-justify-evenly tw-items-center tw-bg-cyan-950 tw-w-full">

        <div class="tw-bg-red-600 tw-pl-3 tw-pr-3 tw-my-2 tw-rounded-md tw-p-1">
            <svg class="tw-w-5 tw-h-5 tw-fill-white">
                <use xlink:href="/sprite.svg#icon-cancel"></use>
            </svg>
        </div>
        <div @click="abrirEditar" expand="block"  class="tw-bg-blue-600 tw-pl-3 tw-pr-3 tw-my-2 tw-rounded-md tw-p-1 tw-cursor-pointer">
            
		<svg class="tw-w-5 tw-h-5 tw-fill-white">
                <use xlink:href="/sprite.svg#icon-edit"></use>
            </svg>
		
        </div>
    </div>
</template>


<script setup lang="ts">
 import { modalController } from '@ionic/vue'
import CrearVenta from '../modal/CrearVenta.vue'

const emit = defineEmits<{ 'venta-actualizada': [] }>()

const props = defineProps<{ venta: any, productos: any[] }>()

const abrirEditar = async () => {
  const modal = await modalController.create({
    component: CrearVenta,
    componentProps: {
      ventaExistente: props.venta
    },
    cssClass: 'modal-fullscreen'
  })
  modal.present()
  const { role } = await modal.onWillDismiss()
  if (role === 'confirm') {
    // emitir para refrescar

emit('venta-actualizada')
  }

}

</script>
