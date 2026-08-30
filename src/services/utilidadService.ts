import { UtilidadPeriodo } from "@/models/types";
import { ventas } from "@/services/ventaService";
import { compras } from "@/services/compraService";

const utilidadPeriodo: UtilidadPeriodo[] = [
  {
    id: 1,
    fechaInicio: '2026-07-18',
    fechaFin: '2026-07-24',
    totalVentas: 200,
    totalCompras: 206,
    utilidad: -6,
    margen: -3,
    fecha: '2026-07-24',
    hora: '14:30'
  },
  {
    id: 2,
    fechaInicio: '2026-07-20',
    fechaFin: '2026-07-22',
    totalVentas: 140,
    totalCompras: 0,
    utilidad: 140,
    margen: 100,
    fecha: '2026-07-22',
    hora: '16:45'
  }
]

export const utilidadService = {
  async obtenerTodos(): Promise<UtilidadPeriodo[]> {
    return [...utilidadPeriodo];
  },

  async ingresarUtilidad(
    fechaInicio: string,
    fechaFin: string,
    totalVentas: number,
    totalCompras: number,
    utilidad: number,
    margen: number,
    fecha: string,
    hora: string
  ): Promise<void> {
    const utilidadNueva: UtilidadPeriodo = {
      id: utilidadPeriodo.length + 1,
      fechaInicio,
      fechaFin,
      totalVentas,
      totalCompras,
      utilidad,
      margen,
      fecha,
      hora
    };

    utilidadPeriodo.push(utilidadNueva);
  },
};
