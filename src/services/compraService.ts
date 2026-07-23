import type { Compra } from "@/models/types";
import type { DetalleCompra } from "@/models/types";
import { materia } from '@/services/materiaService';

export const compra : Compra[] = [
	{id:1, total: 60, fecha:'2026-07-19', hora:'19:00:00'},	
	{id:2, total: 20, fecha:'2026-07-19', hora:'15:00:00'}	
]



export const detalleCompra : DetalleCompra[] = [
	{compra: compra[0], materia: materia[0], cantidad: 1, subtotal: 20.00}, //Si es un objeto lo que se pasa es mas facil el harcodeado
	{compra: compra[0], materia: materia[1], cantidad: 1, subtotal: 20.00},
	{compra: compra[0], materia: materia[2], cantidad: 1, subtotal: 20.00}, //TODO Podriamos intentar con un objeto completo 
	{compra: compra[1], materia: materia[0], cantidad: 1, subtotal: 20.00},
	{compra: compra[1], materia: materia[1], cantidad: 5, subtotal: 20.00}
]

export const compraServices = {
  async obtenerTodos(): Promise<DetalleCompra[]> {
    return detalleCompra;
  },

}
