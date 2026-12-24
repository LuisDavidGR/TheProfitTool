import type { Producto } from "@/models/types";
import { getDataBase } from "./db";
import { Capacitor } from '@capacitor/core'
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite'

const sqlite = new SQLiteConnection(CapacitorSQLite);

/* 
export const productos: Producto[] = [
  { id: 1, nombre: "Hielito de coco", precio: 20, stock: 5 },
  { id: 2, nombre: "Hielito de limon", precio: 20, stock: 5 },
  { id: 3, nombre: "Hielito de jamaica", precio: 20, stock: 5 },
];

export const logProductos = (): void => {
  for (const producto of productos) {
    console.log(producto.nombre);
  }
};

export const productoService = {
  async obtenerTodos(): Promise<Producto[]> {
    return productos;
  },

  async ingresarProducto(
    nombre: string,
    precio: number,
    stock: number,
  ): Promise<void> {
    const productoNuevo: Producto = {
      id: productos.length + 1,
      nombre: nombre,
      precio: precio,
      stock: stock,
    };

    productos.push(productoNuevo);
  },
}; */

export const productoServiceDB = {
  async obtenerTodos(): Promise<Producto[]> {
    const response = await getDataBase().query("SELECT * FROM producto");
    return (response.values ?? []) as Producto[];
  },

    async actualizarProducto(objProduct: Omit<Producto, "id">, idProducto:number): Promise<any> {
    const response = await getDataBase().run("UPDATE producto SET nombre = ?, precio = ?, stock = ?, descripcion = ? WHERE id = ?", [
        objProduct.nombre,
        objProduct.precio,
        objProduct.stock,
        objProduct.descripcion,
        idProducto
    ]);

    const afectados = response.changes?.changes ?? 0;

    return {ok: afectados > 0, afectados};
  },

    async obtenerProductosSeleccionados(productos:any): Promise<Producto[]> {
    const response = await getDataBase().query("SELECT * FROM producto WHERE id IN (?)", productos);
    return (response.values ?? []) as Producto[];
  },

  async ingresarProducto(objProduct: Omit<Producto, "id">): Promise<number> {
    const response = await getDataBase().run(
      "INSERT INTO producto (nombre, precio, stock, descripcion) VALUES (?,?,?,?)",
      [
        objProduct.nombre,
        objProduct.precio,
        objProduct.stock,
        objProduct.descripcion,
      ],
    );
      if (Capacitor.getPlatform() === 'web') {
    await sqlite.saveToStore('sistema-ventas');
  }
    return response.changes?.lastId ?? -1;
  },
};
