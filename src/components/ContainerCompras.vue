<template>
    <div class="tw-flex tw-justify-center tw-items-center">
        <div class="tw-gap-1 tw-bg-slate-400 tw-w-5/6 tw-p-1 tw-rounded-xl tw-mb-5">
        
            <div class="tw-overflow-y-auto">
                <ButtonCrearCompra @compra-creada="procesar2" />
            </div>

            <div class="tw-bg-white tw-text-black  tw-h-[85%] tw-m-2 tw-rounded-md tw-cursor-pointer tw-py-2 tw-px-2">
            Compra #1 -
            <span>
            Coco,
            Fresa
            </span>
            <span>
            $20
            </span>
            </div>

            <!-- TODO: v-for de CardBuy aquí cuando crees el servicio de compras -->

        </div> 
    </div>
</template>

<script setup lang="ts">
import ButtonCrearCompra from './buttons/ButtonCrearCompra.vue';
</script>
