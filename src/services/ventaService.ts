import type { Venta } from "@/models/types";
import type { DetalleVenta } from "@/models/types";
import type { Producto } from "@/models/types";
import { getDataBase } from "./db";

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

    async buscarVentaEnLaMismaFecha(fecha:string): Promise<any>{
      const response = await getDataBase().query("SELECT 1 FROM venta WHERE DATE(fechaYHora) = ? LIMIT 1", [fecha]);
      
      return (response.values?.length ?? 0) > 0;
    },

    async obtenerParaMandarAgrupar({fecha, limite} : any) : Promise<any> {
      const condiciones: string[] = [];
      const params: (string | number)[] = [];
    
/*   if (desde) { condiciones.push('fechaYHora >= ?'); params.push(desde) }
  if (hasta) { condiciones.push('fechaYHora <= ?'); params.push(hasta) } */

      if(fecha) {condiciones.push("DATE(fechaYHora) = ?"); params.push(fecha)}

/*       const where = condiciones.length ? `WHERE ${condiciones.join(' AND ')}` : ''
 */      
      const where = condiciones.length ? `WHERE ${condiciones[0]}` : ''
      const sqlLimite = limite ? 'LIMIT ?' : '';
      if (limite) params.push(limite);

      const sql = `
          SELECT v.id AS venta_id, v.total AS total, v.fechaYHora as fechaYHora, v.notas as notas, dv.id AS detalle_venta_id , dv.cantidad AS cantidad, dv.subtotal AS subtotal, p.nombre AS producto
          FROM (
            SELECT * 
            FROM venta 
            ${where}
            ORDER BY fechaYHora DESC
            ${sqlLimite}
          ) AS v 
          JOIN detalle_venta AS dv ON v.id = dv.venta
          JOIN producto AS p ON dv.producto = p.id
          ORDER BY v.fechaYHora DESC; `;


    const response = await getDataBase().query(
      sql, params
    )
      return (response.values ?? []) as any[];
    },





  async insertarDetalleVenta(objDetalleVenta: Omit<DetalleVenta, "id">): Promise<any>{
    const response = await getDataBase().run(
      "INSERT INTO detalle_venta (venta, producto, cantidad, subtotal, precio_unitario) VALUES (?, ?, ?, ?, ?) ", [objDetalleVenta.venta, objDetalleVenta.producto, objDetalleVenta.cantidad, objDetalleVenta.subtotal, objDetalleVenta.precio_unitario]
    )

    const id = response.changes?.lastId ?? -1; 
    return {ok: id > 0, id, afectados: response.changes?.changes ?? 0};
  },
    async buscarDetalleVenta(detalleVentaID : number, producto : number): Promise<DetalleVenta[]>{
    const response = await getDataBase().query(
      "SELECT * FROM detalle_venta WHERE venta = (?) AND producto = (?)", [detalleVentaID, producto]
    )
    return (response.values ?? []) as DetalleVenta[] ;
  },
      async actualizarDetalleVenta(detalleVentaID : number, detalleVentaCantidad : number, detalleVentaSubtotal : number) : Promise<any> {
    const response = await getDataBase().run(
      "UPDATE detalle_venta SET cantidad = ?, subtotal = ? WHERE id = ?", [detalleVentaCantidad, detalleVentaSubtotal, detalleVentaID]
    )

    const afectados = response.changes?.changes ?? 0;

    return {ok: afectados > 0, afectados};

  },
      async obtenerProductosSeleccionados(productos:any, venta:any): Promise<Producto[]> {
      const response = await getDataBase().query("SELECT producto FROM detalle_venta WHERE producto IN (?) AND venta = ?", [productos, venta]);
      return (response.values ?? []) as Producto[];
    },


          async obtenerVentaSeleccionada(venta:any): Promise<Venta[]> {
      const response = await getDataBase().query("SELECT id, total, notas, fechaYHora FROM detalle_venta as dv inner join venta as v on dv.venta = v.id WHERE venta = ?", [venta]);
      return (response.values ?? []) as Venta[];
    },

  async actualizarTotalVenta(id: number, total: number): Promise<any> {
  const response = await getDataBase().run(
    "UPDATE venta SET total = ? WHERE id = ?",
    [total, id]
  );  
  const afectados = response.changes?.changes ?? 0;
  return {ok: afectados > 0, afectados}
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
      [ventaActual]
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
