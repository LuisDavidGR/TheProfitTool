<style>

</style>

<template>
            <div class="tw-flex tw-flex-col tw-w-full "> 

      <button class="tw-bg-emerald-400 tw-p-3  tw-text-white tw-font-bold " @click="descargarImagen()">Descargar imagen</button>
</div>
</template>

<script setup lang="ts"> // setup para reconocer la funcion
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { toPng } from 'html-to-image';

const props = defineProps<{htmlElementProps:HTMLElement; fileName?: string}>() // Declaracion de props multiples


async function descargarImagen() {
  if (!props.htmlElementProps) return;
  const dataUrl = await toPng(props.htmlElementProps, { pixelRatio: 2 })

  if(!Capacitor.isNativePlatform()){ // Web
      const link = document.createElement("a");
  link.href = dataUrl;
  link.download =  props.fileName ? props.fileName :  "captura.png";
  link.click();
    return;
}

  const base64 = dataUrl.split(',')[1];
  const { uri } = await Filesystem.writeFile({
    path: props.fileName ? props.fileName :  "captura.png",
    data: base64,
    directory: Directory.Cache
  });

  await Share.share({title: props.fileName ? props.fileName :  "captura", url: uri})



}


</script>

