import type { Materia } from "@/models/types";

export const materia: Materia[] = [
  { id: 1, nombre: "Leche", costo: 20, descripcion: "En el Oxxo" },
  { id: 2, nombre: "Fresas", costo: 20, descripcion: "Compradas en el sobre ruedas" },
  { id: 3, nombre: "Coco", costo: 20, descripcion: "Coco comprado en el florido" },
];


  // export const vacio = () : void => {
  //   for (const a of producto){
  //       console.log(a.nombre);
  //   }
  // }

export const materiaService = {
  async obtenerTodos(): Promise<Materia[]> {
    return materia;
  },



  async ingresarMateria(
    nombre: string,
    costo: number,
    descripcion: string,
  ): Promise<void> {
    const materiaNueva: Materia = {
      id: 10,
      nombre: nombre,
      costo: costo,
      descripcion: descripcion,
    };

    materia.push(materiaNueva)
  },
};
