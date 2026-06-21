import type { Producto } from "@/models/types";

export const producto: Producto[] = [
  { id: 1, nombre: "Hielito de coco", precio: 20, stock: 5 },
  { id: 2, nombre: "Hielito de limon", precio: 20, stock: 5 },
  { id: 3, nombre: "Hielito de jamaica", precio: 20, stock: 5 },
];


  export const vacio = () : void => {
    for (const a of producto){
        console.log(a.nombre);
    }
  }

export const productoService = {
  async obtenerTodos(): Promise<Producto[]> {
    return producto;
  },



  async ingresarProducto(
    nombre: string,
    precio: number,
    stock: number,
  ): Promise<void> {
    const productoNuevo: Producto = {
      id: 10,
      nombre: nombre,
      precio: precio,
      stock: stock,
    };

    producto.push(productoNuevo)
  },
};
