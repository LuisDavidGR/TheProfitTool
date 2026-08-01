<template>
    <div class="tw-flex tw-justify-center tw-items-center  tw-w-full">
        <div class="tw-gap-1 tw-bg-slate-400 tw-w-5/6 tw-p-1 tw-rounded-xl tw-mb-5">
        
            <div class="tw-overflow-y-auto">
            QUE PINGAS
            </div>

            <div class="tw-bg-white tw-flex  tw-items-center tw-overflow-y-auto">
            <div v-for="utilidad in utilidades" :key="utilidad.id" class="tw-text-black">
            <span>Utilidad: {{ utilidad.id }}</span>
                
                {{ utilidad.margen }}
                {{ utilidad.utilidad }}
            </div>
            </div>

        </div> 
    </div>
</template>

<script setup lang="ts">
import { utilidadService } from '@/services/utilidadService'
import { ref } from 'vue'

const utilidades = ref<any[]>([]);

async function cargarUtilidades() {
  utilidades.value = await utilidadService.obtenerTodos()
}

defineExpose({ cargarUtilidades })
cargarUtilidades()

</script>