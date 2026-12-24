import type { Compra } from "@/models/types";
import type { DetalleCompra } from "@/models/types";
// import { materia } from '@/services/materiaService';
import { getDataBase } from "./db";


export const compraServicesDB = {
  async obtenerTodosLosDetallesCompra(): Promise<DetalleCompra[]> {
    const response = await getDataBase().query("SELECT * FROM detalle_compra");
    return (response.values ?? []) as DetalleCompra[];
  },

  async obtenerInformacionCompra(compra: number): Promise<Compra[]> {
    const response = await getDataBase().query(
      "SELECT id, total, notas, fechaYHora FROM compra WHERE id = ?",
      [compra],
    );
    return (response.values ?? []) as Compra[];
  },



  async obtenerLosMaterialesEnDetalle(compra: number): Promise<DetalleCompra[]> {
    const response = await getDataBase().query(
      "SELECT m.id as idMaterial, m.nombre as nombreMaterial, m.costo as costoMaterial, dc.subtotal as subtotalMaterial, dc.cantidad as cantidadMaterial, dc.costo_unitario as costo_unitario FROM detalle_compra as dc INNER JOIN materia as m on dc.materia = m.id WHERE dc.compra = ? ",
      [compra],
    );
    return (response.values ?? []) as DetalleCompra[];
  },

  async insertarDetalleDeCompra(
    objDetalleCompra: Omit<DetalleCompra, "id">,
  ): Promise<any> {
    const response = await getDataBase().run(
      "INSERT INTO detalle_compra (compra, materia, cantidad, subtotal, costo_unitario) VALUES (?,?,?,?,?)",
      [
        objDetalleCompra.compra,
        objDetalleCompra.materia,
        objDetalleCompra.cantidad,
        objDetalleCompra.subtotal,
        objDetalleCompra.costo_unitario,
      ],
    );

    const id = response.changes?.lastId ?? -1;
    return {ok: id > 0, id, afectados: response.changes?.changes ?? 0};
  },
  async buscarDetalleCompra(
    detalleCompraID: number,
    materia: number,
  ): Promise<DetalleCompra[]> {
    const response = await getDataBase().query(
      "SELECT * FROM detalle_compra WHERE compra = ? AND materia = ?",
      [detalleCompraID, materia],
    );
    return (response.values ?? []) as DetalleCompra[];
  },
  async actualizarTotalCompra(id: number, total: number): Promise<any> {
    const response = await getDataBase().run("UPDATE compra SET total = ? WHERE id = ?", [
      total,
      id,
    ]);

    const afectados = response.changes?.changes ?? 0;

    return {ok: afectados > 0, afectados}
  },


   async buscarDetallesPorMateriales(
    materiales: any,
    compraActual: any,
  ): Promise<any> {
    if (!materiales || materiales.length === 0) return [];

    const placeholders = materiales.map(() => "?").join(", ");
    const sql = `SELECT id FROM detalle_compra WHERE compra = ? AND materia IN (${placeholders})`;

    const response = await getDataBase().query(
      sql,
      [compraActual, ...materiales],
    );

    return (response.values ?? []) as any[];

  },

  async eliminarDetalleCompra(
    detalles: number[],
  ): Promise<any> {
    if (!detalles || detalles.length === 0) return;

    const placeholders = detalles.map(() => "?").join(", ");
    // const placeholdersFaltantes = faltantes.map(() => "?").join(", ");
    const sql = `DELETE FROM detalle_compra WHERE id IN (${placeholders})`;

    const response = await getDataBase().run(sql, detalles);

    const afectados = response.changes?.changes ?? 0;

    return {ok: afectados > 0, afectados};
  },

  async buscarDetallesDeCompra(compra: any): Promise<void> {
    await getDataBase().query(
      "SELECT id FROM detalle_compra WHERE compra IN (?)",
      [compra]
    );
  },

  async buscarMaterialesDeDetallesDeCompra(
    materiales: any,
    compraActual: any,
  ): Promise<void> {
    await getDataBase().query(
      "SELECT id FROM detalle_compra WHERE materiales IN (?) AND compra = ?",
      [materiales, compraActual],
    );
  },

  async buscarLosDetallesDeLaCompra(compraActual: any): Promise<void> {
    await getDataBase().query(
      "SELECT id FROM detalle_compra WHERE  compra = ?",
      [compraActual]
    );
  },

 

  async buscarLosDetallesDeLaCompraMateriales(compraActual: any): Promise<any> {
    const response = await getDataBase().query(
      "SELECT dc.id as idDetalle, m.id as idMaterial FROM detalle_compra as dc INNER JOIN materia as m ON dc.materia = m.id WHERE dc.compra = ?",
      [compraActual]
    );

    return (response.values ?? []) as any[];
  },

  async actualizarDetalleCompra(
    detalleCompraID: number,
    detalleCompraCantidad: number,
    detalleCompraSubtotal: number,
  ): Promise<any> {
    const response = await getDataBase().run(
      "UPDATE detalle_compra SET cantidad = (?), subtotal = (?) WHERE id = (?)",
      [detalleCompraCantidad, detalleCompraSubtotal, detalleCompraID],
    );

    const afectados = response.changes?.changes ?? 0;

    return {ok: afectados > 0, afectados}
  },

  async obtenerTodasLasCompras(): Promise<Compra[]> {
    const response = await getDataBase().query("SELECT * FROM compra");

    return (response.values ?? []) as Compra[];
  },

  async insertarCompra(objCompra: Omit<Compra, "id">): Promise<number> {
    const response = await getDataBase().run(
      "INSERT INTO compra (total, notas, fechaYHora) VALUES (?,?,?)",
      [objCompra.total, objCompra.notas, objCompra.fechaYHora],
    );
    return response.changes?.lastId ?? -1;
  },

  async buscarCompraEnLaMismaFecha(fecha: string): Promise<boolean> {
  const response = await getDataBase().query(
    "SELECT 1 FROM compra WHERE DATE(fechaYHora) = ? LIMIT 1",
    [fecha],
  )
  return (response.values?.length ?? 0) > 0;
},

    async obtenerParaMandarAgrupar({fecha, limite} : any) : Promise<any> {
      const condiciones: string[] = [];
      const params: (string | number)[] = [];


      if(fecha) {condiciones.push("DATE(fechaYHora) = ?"); params.push(fecha)}
 
      const where = condiciones.length ? `WHERE ${condiciones[0]}` : ''
      const sqlLimite = limite ? 'LIMIT ?' : '';
      if (limite) params.push(limite);

      const sql = `
          SELECT c.id AS compra_id, c.total AS total, c.fechaYHora as fechaYHora, c.notas as notas, dc.id AS detalle_compra_id , dc.cantidad AS cantidad, dc.subtotal AS subtotal, m.nombre AS materia
          FROM (
            SELECT * 
            FROM compra 
            ${where}
            ORDER BY fechaYHora DESC
            ${sqlLimite}
          ) AS c 
          JOIN detalle_compra AS dc ON c.id = dc.compra
          JOIN materia AS m ON dc.materia = m.id
          ORDER BY c.fechaYHora DESC; `;


    const response = await getDataBase().query(
      sql, params
    )
      return (response.values ?? []) as any[];
    },
};
