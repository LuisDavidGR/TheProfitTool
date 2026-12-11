<template>
    <div class="tw-flex tw-justify-center tw-items-center">
        <div class="tw-flex tw-gap-4 tw-justify-center tw-items-center tw-w-5/6 tw-m-4 tw-p-4 tw-bg-white tw-shadow-md tw-text-black tw-rounded-md" >
			<span>¡Agrega un nuevo {{ tipo }}! </span>

	<span v-if="tipo === 'producto'"><ButtonAgregarProducto /></span>
	<span v-if="tipo === 'material'"><ButtonAgregarMateria /></span>
	<span v-if="tipo === 'utilidad'"><ButtonCrearUtilidad @utilidad-creada="emit('utilidad-creada')"/></span>
    
    </div>

    
    </div>

</template>

<script setup lang="ts">
import ButtonAgregarProducto from './buttons/ButtonAgregarProducto.vue';
import ButtonAgregarMateria from './buttons/ButtonAgregarMateria.vue'
import ButtonCrearUtilidad from './buttons/ButtonCrearUtilidad.vue';

const props = defineProps<{ tipo: 'producto' | 'material' | 'utilidad' }>()

const emit = defineEmits<{ 'utilidad-creada': [] }>()

</script>
