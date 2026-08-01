import type { Materia } from "@/models/types";

export const materia: Materia[] = [
  { id: 1, nombre: "Leche", costo: 28, descripcion: "Leche entera 1L - Oxxo" },
  { id: 2, nombre: "Fresas", costo: 80, descripcion: "Fresas frescas 1kg - mercado" },
  { id: 3, nombre: "Coco", costo: 35, descripcion: "Coco entero - mercado" },
];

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
      id: materia.length + 1,
      nombre: nombre,
      costo: costo,
      descripcion: descripcion,
    };

    materia.push(materiaNueva)
  },
};
