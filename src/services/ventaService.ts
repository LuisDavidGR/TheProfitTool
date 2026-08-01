import type { Venta } from "@/models/types";
import type { DetalleVenta } from "@/models/types";
import { productos } from "@/services/productoService";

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
