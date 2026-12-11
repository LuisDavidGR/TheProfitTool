// src/domain/prestamos/agruparPrestamosPorSocio.ts

import { fechaHoraTijuana } from "@/utils/fechaTijuana"

/* 
export interface PrestamoAgrupado {
  prestamoId: number
  fecha: string
  hora: string
  socio: string
  libros: string[]
}
 */

/* 
  const detalles = await compraServicesDB.obtenerTodosLosDetallesCompra()
  const agruparCompras: Record<number, any> = {};



  for (const detalle of detalles) {
    if (!agruparCompras[detalle.compra]) {
      agruparCompras[detalle.compra] = {
        compra: {},
        materiales: []
      }
    }

    const detalleCompleto = await compraServicesDB.obtenerInformacionCompra(detalle.compra);
    const materiales = await compraServicesDB.obtenerLosMaterialesEnDetalle(detalle.compra);


    agruparCompras[detalle.compra].materiales = materiales.map((material: any) => {
      return { nombre: material.nombreMaterial, precio: material.costoMaterial, subtotal: material.subtotalMaterial, cantidad: material.cantidadMaterial }
    });


    const resultadoFormateoCompra = detalleCompleto.map((compra: any) => {

      const formateoFecha = new Date(compra.fechaYHora);

      return {
        id: compra.id,
        total: compra.total,
        ...fechaHoraTijuana(compra.fechaYHora)
      };

    });

    agruparCompras[detalle.compra].compra = resultadoFormateoCompra[0];

  }




  comprasAgrupadas.value = Object.values(agruparCompras)
*/

export function agruparVentas(filas: any[], tipo: 'compra' | 'venta' | 'utilidad'): any[] {
  const mapa = new Map<number, any>()

  for (const fila of filas) {
    
    if(tipo == "venta"){
          let venta = mapa.get(fila.venta_id)
    
    if (!venta) {
      const {fecha, hora} = fechaHoraTijuana(fila.fechaYHora)
      venta = {
        ventaId: fila.venta_id,
        total: fila.total,
        fecha: fecha,
        hora: hora,
        notas: fila.notas,
        detalles: [],
      }
      mapa.set(fila.venta_id, venta)
    }
    
    venta.detalles.push({
        detalleId: fila.detalle_venta_id,
        producto: fila.producto,
        cantidad: fila.cantidad,
        subtotal: fila.subtotal
    });
    }

    if(tipo == "compra"){
    let compra = mapa.get(fila.compra_id)
    
    if (!compra) {
      const {fecha, hora} = fechaHoraTijuana(fila.fechaYHora)
      compra = {
        compraId: fila.compra_id,
        total: fila.total,
        fecha: fecha,
        hora: hora,
        notas: fila.notas,
        detalles: [],
      }
      mapa.set(fila.compra_id, compra)
    }
    
    compra.detalles.push({
        detalleId: fila.detalle_compra_id,
        material: fila.materia,
        cantidad: fila.cantidad,
        subtotal: fila.subtotal
    });
    }
        if(tipo == "utilidad"){
    let utilidad = mapa.get(fila.id)
    /* 
    id: number
  venta: string
  compra: string
  fechaInicio: string
  fechaFin: string
  totalVentas: number
  totalCompras: number
  utilidad: number      // totalVentas - totalCompras
  margen: number         // (utilidad / totalVentas) × 100
  fechaCreacion: string
    */
    if (!utilidad) {
      const {fecha, hora} = fechaHoraTijuana(fila.fechaCreacion)
      utilidad = {
        id: fila.compra_id,
        venta: fila.total,
        compra: fila.compra,
        fechaInicio: hora,
        fechaFin: fila.notas,
        totalVentas: fila.notas,
        totalCompras: fila.notas,
        utilidad: fila.notas,
        fechaCreacion: fecha,
        detalles: [],
      }
      mapa.set(fila.id, utilidad)
    }
    
/*     utilidad.detalles.push({
        detalleId: fila.detalle_compra_id,
        material: fila.materia,
        cantidad: fila.cantidad,
        subtotal: fila.subtotal
    }); */
    }

  }

  return [...mapa.values()]
}