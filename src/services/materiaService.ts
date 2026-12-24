import type { Materia, Producto } from "@/models/types";
import { getDataBase } from "./db";

/* export const materia: Materia[] = [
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
}; */


export const materiaServiceDB = {
  async obtenerTodos(): Promise<Materia[]> {
    const response = await getDataBase().query("SELECT id,nombre,costo, descripcion FROM materia")
    return (response.values ?? []) as Materia[];
  },

  async ingresarMateria(
    objMateria: Omit<Materia, "id">
  ): Promise<number> {
    const response = await getDataBase().run("INSERT INTO materia (nombre, costo, descripcion) VALUES (?, ?, ?)", [objMateria.nombre, objMateria.costo, objMateria.descripcion])
    return response.changes?.lastId ?? -1;
  },

  async actualizarMateria(objMateria: Omit<Materia, "id">, idMateria:number): Promise<any> {
    console.log("q",idMateria);
    console.log("r",objMateria);
    
    const response = await getDataBase().run("UPDATE materia SET nombre = ?, costo = ?, descripcion = ? WHERE id = ?", [
        objMateria.nombre,
        objMateria.costo,
        objMateria.descripcion,
        idMateria
    ]);

    
    const afectados = response.changes?.changes ?? 0;
    return {ok: afectados > 0, afectados};
  },
  
};