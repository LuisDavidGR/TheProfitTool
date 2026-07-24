import type { Compra } from "@/models/types";
import type { DetalleCompra } from "@/models/types";
import { materia } from '@/services/materiaService';

export const compras: Compra[] = [
	{id:1, total: 60, fecha:'2026-07-19', hora:'19:00:00'},	
	{id:2, total: 20, fecha:'2026-07-19', hora:'15:00:00'}	
]

export const detallesCompra: DetalleCompra[] = [
	{compra: compras[0], materia: materia[0], cantidad: 1, subtotal: 20.00},
	{compra: compras[0], materia: materia[1], cantidad: 1, subtotal: 20.00},
	{compra: compras[0], materia: materia[2], cantidad: 1, subtotal: 20.00},
	{compra: compras[1], materia: materia[0], cantidad: 1, subtotal: 20.00},
	{compra: compras[1], materia: materia[1], cantidad: 5, subtotal: 20.00}
]

export const compraServices = {
  async obtenerTodos(): Promise<DetalleCompra[]> {
    return detallesCompra;
  },
}
