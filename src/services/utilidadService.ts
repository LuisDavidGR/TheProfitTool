import { UtilidadPeriodo } from "@/models/types";
// import { ventas } from "@/services/ventaService";
// import { compras } from "@/services/compraService";
import { getDataBase } from "./db";
import { Capacitor } from '@capacitor/core';
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite';

const sqlite = new SQLiteConnection(CapacitorSQLite);

/* const utilidadPeriodo: UtilidadPeriodo[] = [
  {
    id: 1,
    fechaInicio: '2026-07-18',
    fechaFin: '2026-07-24',
    totalVentas: 200,
    totalCompras: 206,
    utilidad: -6,
    margen: -3,
    fechaCreacion: '2026-07-24',
  },
  {
    id: 2,
    fechaInicio: '2026-07-20',
    fechaFin: '2026-07-22',
    totalVentas: 140,
    totalCompras: 0,
    utilidad: 140,
    margen: 100,
    fechaCreacion: '2026-07-22',
  }
]

export const utilidadService = {
  async obtenerTodos(): Promise<UtilidadPeriodo[]> {
    return [...utilidadPeriodo];
  },

};
 */
export const utilidadServiceDB = {
  async obtenerTodasLasUtilidades(): Promise<UtilidadPeriodo[]> {
    const response = await getDataBase().query("SELECT * FROM utilidad_periodo");

    return (response.values ?? []) as UtilidadPeriodo[];
  },
   async filtrarPorFecha({fecha, limite} : any) : Promise<any> {
      const condiciones: string[] = [];
      const params: (string | number)[] = [];


      if(fecha) {condiciones.push("DATE(fechaCreacion) = ?"); params.push(fecha)}
 
      const where = condiciones.length ? `WHERE ${condiciones[0]}` : ''
      const sqlLimite = limite ? 'LIMIT ?' : '';
      if (limite) params.push(limite);

      const sql = `SELECT * FROM utilidad_periodo ${where} ORDER BY id DESC  ${sqlLimite}`;


    const response = await getDataBase().query(
      sql, params
    )
      return (response.values ?? []) as any[];
    },

  async ingresarUtilidad(
    objUtilidad : Omit<UtilidadPeriodo, "id">
  ): Promise<number> {
    // const utilidadNueva: UtilidadPeriodo = {
    //   id: utilidadPeriodo.length + 1,
    //   fechaInicio,
    //   fechaFin,
    //   totalVentas,
    //   totalCompras,
    //   utilidad,
    //   margen,
    //   fecha,
    //   hora
    // };

    const response = await getDataBase().run(
      "INSERT INTO utilidad_periodo(venta, compra, fechaInicio, fechaFin, totalVentas, totalCompras, utilidad, margen, fechaCreacion) VALUES (?, ?, ?,?,?,?,?,?,?)", [
      objUtilidad.venta,
      objUtilidad.compra,
      objUtilidad.fechaInicio,
      objUtilidad.fechaFin,
      objUtilidad.totalVentas,
      objUtilidad.totalCompras,
      objUtilidad.utilidad,
      objUtilidad.margen,
      objUtilidad.fechaCreacion
      ] 
    )

    if (Capacitor.getPlatform() === 'web') {
      await sqlite.saveToStore('sistema-ventas');
    }

    return response.changes?.lastId ?? -1;

    // utilidadPeriodo.push(utilidadNueva);
  },

      async obtenerFecha({fecha, limite} : any) : Promise<any> {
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
};