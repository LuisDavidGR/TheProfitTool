import type { Venta } from "@/models/types";
import type { DetalleVenta } from "@/models/types";
import type { Producto } from "@/models/types";
import { getDataBase } from "./db";
/* 
export const ventas: Venta[] = [
  { id: 1, total: 60, fecha: "2026-07-20", hora: "10:30" },
  { id: 2, total: 100, fecha: "2026-07-22", hora: "14:15" },
  { id: 3, total: 40, fecha: "2026-07-24", hora: "09:45" },
];

export const detallesVenta: DetalleVenta[] = [
  { venta: ventas[0], producto: productos[0], cantidad: 1, subtotal: 20 },
  { venta: ventas[0], producto: productos[1], cantidad: 1, subtotal: 20 },
  { venta: ventas[0], producto: productos[2], cantidad: 1, subtotal: 20 },
  { venta: ventas[1], producto: productos[1], cantidad: 2, subtotal: 40 },
  { venta: ventas[1], producto: productos[2], cantidad: 2, subtotal: 40 },
  { venta: ventas[1], producto: productos[0], cantidad: 1, subtotal: 20 },
  { venta: ventas[2], producto: productos[0], cantidad: 2, subtotal: 40 },
];

export const ventaServices = {
  async obtenerTodos(): Promise<DetalleVenta[]> {
    return detallesVenta;
  },
  async obtenerTodosVentas(): Promise<Venta[]> {
    return ventas;
  },
};
 */


/* 
select p.nombre, p.precio, v.total, dv.subtotal, dv.cantidad
from detalle_venta as dv
inner join producto as p on dv.producto = p.id
inner join venta as v on dv.venta = v.id
where venta = ?
*/

/* 
select p.nombre, p.precio, dv.subtotal, dv.cantidad
from detalle_venta as dv
inner join producto as p on dv.producto = p.id
where dv.venta = ?
*/

export const ventaServicesDB = {
  async obtenerTodosLosDetallesVenta(): Promise<DetalleVenta[]> {
    const response = await getDataBase().query("SELECT * FROM detalle_venta");
    return (response.values ?? []) as DetalleVenta[];
  },

    async obtenerUltimoProductoVendido(ventaId : number): Promise<Producto[]> {
    const response = await getDataBase().query("SELECT p.nombre as nombre, dv.cantidad as cantidad FROM detalle_venta as dv INNER JOIN producto as p on dv.producto = p.id WHERE dv.venta = ? ORDER BY dv.id DESC LIMIT 1", [ventaId]);
    return (response.values ?? []) as Producto[];
  },

    async obtenerTodosLosProductos(): Promise<Producto[]> {
    const response = await getDataBase().query("SELECT * FROM producto");
    return (response.values ?? []) as Producto[];
  },

      async obtenerInformacionVenta(venta:number): Promise<Venta[]> {
      const response = await getDataBase().query("SELECT id, fechaYHora, total FROM venta WHERE id = ?", [venta]);
      return (response.values ?? []) as Venta[];
    },

          async obtenerLosProductosDeVentaPorDetalle(venta:any): Promise<any> {
      const response = await getDataBase().query("SELECT p.nombre as nombreProducto, p.precio as precioProducto, dv.subtotal subtotalProducto, dv.cantidad as cantidadProducto FROM detalle_venta as dv INNER JOIN producto as p on dv.producto = p.id WHERE dv.venta = ? ", [venta]);
      return (response.values ?? []) as any[];
    },

    async obtenerParaMandarAgrupar({fecha, limite} : any) : Promise<any> {
      const condiciones: string[] = [];
      const params: (string | number)[] = [];
    
      const where = condiciones.length ? `WHERE ${condiciones.join(' AND ')}` : ''
      const sqlLimite = limite ? 'LIMIT ?' : '';
      if (limite) params.push(limite);

      const sql = `
          SELECT v.id AS venta, v.total AS total, dv.id AS detalle_venta, dv.cantidad AS CANTIDAD, dv.subtotal AS subtotal, p.nombre AS producto
          FROM (
            SELECT * 
            FROM venta 
            ORDER BY fechaYHora DESC
            LIMIT 5
          ) AS v 
          JOIN detalle_venta AS dv ON v.id = dv.venta
          JOIN producto AS p ON dv.producto = p.id
          ORDER BY v.fechaYHora DESC; `;


    const response = await getDataBase().query(
      sql
    )
    /* 
    
    const response = await getDataBase().query(
      sql,
      [ventaActual, ...productos],
    );

    return (response.values ?? []) as any[];
    */
      return (response.values ?? []) as any[];
    },





  async insertarDetalleVenta(objDetalleVenta: Omit<DetalleVenta, "id">): Promise<number>{
    const response = await getDataBase().run(
      "INSERT INTO detalle_venta (venta, producto, cantidad, subtotal) VALUES (?, ?, ?, ?) ", [objDetalleVenta.venta, objDetalleVenta.producto, objDetalleVenta.cantidad, objDetalleVenta.subtotal]
    )
    return response.changes?.lastId ?? -1;
  },
    async buscarDetalleVenta(detalleVentaID : number, producto : number): Promise<DetalleVenta[]>{
    const response = await getDataBase().query(
      "SELECT * FROM detalle_venta WHERE venta = (?) AND producto = (?)", [detalleVentaID, producto]
    )
    return (response.values ?? []) as DetalleVenta[] ;
  },
      async actualizarDetalleVenta(detalleVentaID : number, detalleVentaCantidad : number, detalleVentaSubtotal : number) : Promise<void> {
    const response = await getDataBase().run(
      "UPDATE detalle_venta SET cantidad = ?, subtotal = ? WHERE id = ?", [detalleVentaCantidad, detalleVentaSubtotal, detalleVentaID]
    )

  },
      async obtenerProductosSeleccionados(productos:any, venta:any): Promise<Producto[]> {
      const response = await getDataBase().query("SELECT producto FROM detalle_venta WHERE producto IN (?) AND venta = ?", [productos, venta]);
      return (response.values ?? []) as Producto[];
    },


          async obtenerVentaSeleccionada(venta:any): Promise<Venta[]> {
      const response = await getDataBase().query("SELECT id, total, notas, fechaYHora FROM detalle_venta as dv inner join venta as v on dv.venta = v.id WHERE venta = ?", venta);
      return (response.values ?? []) as Venta[];
    },

  async actualizarTotalVenta(id: number, total: number): Promise<void> {
  await getDataBase().run(
    "UPDATE venta SET total = ? WHERE id = ?",
    [total, id]
  )
},

  async obtenerTodosLasVentas(): Promise<Venta[]> {
     const response = await getDataBase().query("SELECT * FROM venta");
    return (response.values ?? []) as Venta[];
  },
    async insertarVenta(objVenta: Omit<Venta, "id">): Promise<number>{
    const response = await getDataBase().run(
      "INSERT INTO venta (total, notas, fechaYHora) VALUES (?, ?, ?) ", [objVenta.total, objVenta.notas, objVenta.fechaYHora]
    )
    return response.changes?.lastId ?? -1;
  },


  // EDICION

    async buscarLosDetallesDeLaVentaActual(ventaActual: any): Promise<any> {
    const response = await getDataBase().query(
      "SELECT dv.id as idDetalle, p.id as idProducto FROM detalle_venta as dv INNER JOIN producto as p ON dv.producto = p.id WHERE dv.venta = ?",
      ventaActual,
    );

    return (response.values ?? []) as any[];
  },

     async buscarLosDetallesPorVentaYProductos(
    productos: any,
    ventaActual: any,
  ): Promise<any> {
    if (!productos || productos.length === 0) return [];

    const placeholders = productos.map(() => "?").join(", ");
    const sql = `SELECT id FROM detalle_venta WHERE venta = ? AND producto IN (${placeholders})`;

    const response = await getDataBase().query(
      sql,
      [ventaActual, ...productos],
    );

    return (response.values ?? []) as any[];

  },

    async eliminarDetallesVenta(
    detalles: number[],
  ): Promise<void> {
    if (!detalles || detalles.length === 0) return;

    const placeholders = detalles.map(() => "?").join(", ");
    const sql = `DELETE FROM detalle_venta WHERE id IN (${placeholders})`;

    await getDataBase().run(sql, detalles);
  },

};
