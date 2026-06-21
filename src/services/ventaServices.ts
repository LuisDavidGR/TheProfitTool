import type { Venta } from "@/models/types";
import type { DetalleVenta } from "@/models/types";
import { producto } from '@/services/productoServices';

export const venta : Venta[] = [
	{id:1, total: 60, fecha:'2025-05-19', hora:'19:00:00'},	
	{id:2, total: 20, fecha:'2025-05-19', hora:'15:00:00'}	
]



export const detalleVenta : DetalleVenta[] = [
	{venta: venta[0], producto: producto[0], cantidad: 1, subtotal: 20.00}, //Si es un objeto lo que se pasa es mas facil el harcodeado
	{venta: venta[0], producto: producto[1], cantidad: 1, subtotal: 20.00},
	{venta: venta[0], producto: producto[2], cantidad: 1, subtotal: 20.00}, //TODO Podriamos intentar con un objeto completo 
	{venta: venta[1], producto: producto[0], cantidad: 1, subtotal: 20.00},
	{venta: venta[1], producto: producto[1], cantidad: 5, subtotal: 20.00}
]

export const ventaServices = {
  async obtenerTodos(): Promise<DetalleVenta[]> {
    return detalleVenta;
  },

}
