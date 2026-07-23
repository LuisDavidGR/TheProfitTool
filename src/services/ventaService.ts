import type { Venta } from "@/models/types";
import type { DetalleVenta } from "@/models/types";
import { productos } from '@/services/productoService';

export const ventas: Venta[] = [
  {id: 1, total: 60, fecha: '2025-05-19', hora: '19:00:00'},
  {id: 2, total: 20, fecha: '2025-05-19', hora: '15:00:00'}
]

export const detallesVenta: DetalleVenta[] = [
  {venta: ventas[0], producto: productos[0], cantidad: 1, subtotal: 20.00},
  {venta: ventas[0], producto: productos[1], cantidad: 1, subtotal: 20.00},
  {venta: ventas[0], producto: productos[2], cantidad: 1, subtotal: 20.00},
  {venta: ventas[1], producto: productos[0], cantidad: 1, subtotal: 20.00},
  {venta: ventas[1], producto: productos[1], cantidad: 5, subtotal: 20.00}
]

export const ventaServices = {
  async obtenerTodos(): Promise<DetalleVenta[]> {
    return detallesVenta;
  },
}
