import { UtilidadBruta } from "@/models/types";
import { ventas } from "@/services/ventaService";
import { compras } from "@/services/compraService";
// import { UtilidadBruta } from "@/models/types";


const utilidadBruta : UtilidadBruta[] = [
    {id:1, venta: ventas[0], compra: [0], fecha: '2025-05-19' , hora: '19:00:00'},
    {id: 2, venta: ventas[1], compra: compras[1], fecha: '2025-05-19', hora: '19:00:00'}
]


export const utilidadService = {
  async obtenerTodos(): Promise<UtilidadBruta[]> {
    return utilidadBruta;
  },

  async ingresarProducto(
    nombre: string,
    precio: number,
    stock: number,
  ): Promise<void> {
    const utilidadNueva: UtilidadBruta = {
      id: 10,
      venta: ,
      compra: ,
      fecha: ,
      
      
    };

    utilidadBruta.push(utilidadNueva);
  },
};
