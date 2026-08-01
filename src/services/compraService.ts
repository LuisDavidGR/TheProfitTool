import type { Compra } from "@/models/types";
import type { DetalleCompra } from "@/models/types";
import { materia } from '@/services/materiaService';

export const compras: Compra[] = [
	{id:1, total: 143, fecha:'2026-07-18', hora:'11:00'},	
	{id:2, total: 63, fecha:'2026-07-21', hora:'16:30'}	
]

export const detallesCompra: DetalleCompra[] = [
	{compra: compras[0], materia: materia[0], cantidad: 1, subtotal: 28.00},
	{compra: compras[0], materia: materia[1], cantidad: 1, subtotal: 80.00},
	{compra: compras[0], materia: materia[2], cantidad: 1, subtotal: 35.00},
	{compra: compras[1], materia: materia[0], cantidad: 1, subtotal: 28.00},
	{compra: compras[1], materia: materia[2], cantidad: 1, subtotal: 35.00}
]

export const compraServices = {
  async obtenerTodos(): Promise<DetalleCompra[]> {
    return detallesCompra;
  },

  async obtenerTodosCompra(): Promise<Compra[]> {
	return compras;
  }
}
