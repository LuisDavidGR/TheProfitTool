<template>
    <div class="tw-flex tw-justify-center tw-items-center  tw-w-full">
        <div class="tw-gap-1 tw-bg-slate-400 tw-w-5/6 tw-p-1 tw-rounded-xl tw-mb-5">
        



            <div  class="tw-text-black tw-mt-3  tw-bg-white tw-overflow-y-auto tw-min-h-12 tw-flex tw-rounded-lg" v-for="utilidad in utilidades" :key="utilidad.id" >


            <div class="tw-p-3">
            <span class="tw-font-semibold" >Utilidad #{{ utilidad.id }}</span>
            <br>
            <span> Margen:  {{ utilidad.margen }} Utilidad: {{ utilidad.utilidad }} </span>
            </div>

            <div class="tw-ml-auto">
            <UtilidadActionButtons></UtilidadActionButtons>
            </div>


            </div>
            

            

        </div> 
    </div>
</template>

<script setup lang="ts">
import { utilidadServiceDB } from '@/services/utilidadService'
import { ref } from 'vue'
import UtilidadActionButtons from './buttons/UtilidadActionButtons.vue';

const utilidades = ref<any[]>([]);

async function cargarUtilidades() {
  utilidades.value = await utilidadServiceDB.obtenerTodasLasUtilidades()
}

defineExpose({ cargarUtilidades })
cargarUtilidades()

</script>