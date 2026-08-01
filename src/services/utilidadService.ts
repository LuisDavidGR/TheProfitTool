import { UtilidadPeriodo } from "@/models/types";
import { ventas } from "@/services/ventaService";
import { compras } from "@/services/compraService";

const utilidadPeriodo: UtilidadPeriodo[] = []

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
