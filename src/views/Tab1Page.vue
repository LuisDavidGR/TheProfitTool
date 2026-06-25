<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>¡Bienvenido! LuisDgr</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="tw-bg-slate-300">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Tab</ion-title>
        </ion-toolbar>
      </ion-header>

      <!-- <ExploreContainer :class="simpleBoolean ? 'tw-text-green-500' : 'tw-text-red-600'  " name="Tab 1 page AQUI SI"/> -->
      <!--Para añadir varias clases es :class "{clase1: simpleBoolean, clase2: true} " -->
      <!--  v-if="condicion" si se cumple la condicion mostrar una etiqueta html v-else-if y v-else -->
      <!-- <h2 @click="añade1" >{{ number }}</h2> -->
      <!-- <ButtonAdd></ButtonAdd> -->
      <!-- <CardRecipe></CardRecipe> -->
      <AddItems></AddItems>
      <ContainerCards></ContainerCards>
    </ion-content>
  </ion-page>

  <!-- Para pasar info PADRE componente <Ejemplo enviar="hola"> </Ejemplo>  Si se quiere utilizar una variable con v-bind o : y el nombre de la variable-->

  <!--En el hijo poner: defineProps({msg:string}) y en el html <p> {{ msg }} ..  -->
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonModal, IonItem, IonList, IonAvatar, IonImg, IonLabel } from '@ionic/vue';
import ExploreContainer from '@/components/ExploreContainer.vue';
import ButtonAdd from '@/components/ButtonAdd.vue';
import CardRecipe from '@/components/CardRecipe.vue';
import ContainerCards from '@/components/ContainerCards.vue';
import AddItems from '@/components/AddItems.vue';

import { ref } from 'vue';

const modal = ref();

const dismiss = () => modal.value.$el.dismiss();


// let number = ref(0)

// setInterval(() => {
//   number.value++
// }, 1000);

// const añade1 = () : void => {
//   number.value++
// }


// const simpleBoolean = true

// const condicion = true



// const myValue = ref("texto")
// const myid = "id" 

// <h1 v-bind:id="myid"> Esto es para poner ATRIBUTOS dinamicos a un elemento html ":" solo con puntos manera cortas
// usando v-model se puede cambiar el valor de un input de manera reactiva

// arreglo = [...muchaspelis]
// Para utilizar el for renderizando lo que hay dentro de un array es
// <p v-for="(movie, index) in arreglo" :key="movie"> index para sacar el indice
// {{movie}}
//</p>

// Para objetos

// arreglo = [...muchaspelis]
// Para utilizar el for renderizando lo que hay dentro de un array es
// <p v-for="animal in animales" :key="animal.id"> 
// {{animal.nombre}}
//<img :src"animal.img">
//</p>


// const emit = defineEmits(["login"]) // definicion de los eventos en un arreglo personalizados
// const userName = ref("Adrian") // Hardcodeado nombre 

// const login = () => {
//   emit("login", userName.value) con emit escogemos el evento personalizado y el valor que manaremos
// }

// <button @click="login">login... evento click lllama a la funcion vacia login

// En la vista del padre

// displayName = ref("") para reactividad

// const elnombreRecibido = (parametroNombre) => {
//   displayName.value = parametroNombre
// }

// Luego en un template

// <h1> Hola {{dispplayName}}

// <Componente @login="elnombreRecibido"
</script>


<style>
  ion-modal {
    --height: 50%;
    --border-radius: 16px;
    --box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  }

  ion-modal::part(backdrop) {
    background: rgba(209, 213, 219);
    opacity: 1;
  }

  ion-modal ion-toolbar {
    --background: rgb(14 116 144);
    --color: white;
  }
</style>
