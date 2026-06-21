import type { Venta } from "@/models/types";
import type { DetalleVenta } from "@/models/types";
import { producto } from 'productoServices';

const venta : Venta[] = [
	{id:1, total: 60, fecha:'2025-05-19', hora:'19:00:00'},	
	{id:2, total: 20, fecha:'2025-05-19', hora:'15:00:00'}	
]



const detalleVenta : DetalleVenta[] = [
	{venta: 1, producto: producto[0].id, cantidad: 1, subtotal: 20.00},
	{venta: 1, producto: producto[1].id, cantidad: 1, subtotal: 20.00},
	{venta: 1, producto: producto[2].id, cantidad: 1, subtotal: 20.00},
	{venta: 2, producto: producto[0].id, cantidad: 1, subtotal: 20.00}
]

export const ventaServices = {
  async obtenerTodos(): Promise<DetalleVenta[]> {
    return detalleVenta;
  },

}
