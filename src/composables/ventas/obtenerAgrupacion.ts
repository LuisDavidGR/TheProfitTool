import { ref, watch, type Ref } from 'vue'
import { agruparVentas } from '@/domain/ventas/ventas';
import { ventaServicesDB } from '@/services/ventaService';
import { compraServicesDB } from '@/services/compraService';
import { utilidadServiceDB } from '@/services/utilidadService';

export interface Rango { desde?: string; hasta?: string }





/* 
  const detalles = await compraServicesDB.obtenerTodosLosDetallesCompra()
  const agruparCompras: Record<number, any> = {};



  for (const detalle of detalles) {
    if (!agruparCompras[detalle.compra]) {
      agruparCompras[detalle.compra] = {
        compra: {},
        materiales: []
      }
    }

    const detalleCompleto = await compraServicesDB.obtenerInformacionCompra(detalle.compra);
    const materiales = await compraServicesDB.obtenerLosMaterialesEnDetalle(detalle.compra);


    agruparCompras[detalle.compra].materiales = materiales.map((material: any) => {
      return { nombre: material.nombreMaterial, precio: material.costoMaterial, subtotal: material.subtotalMaterial, cantidad: material.cantidadMaterial }
    });


    const resultadoFormateoCompra = detalleCompleto.map((compra: any) => {

      const formateoFecha = new Date(compra.fechaYHora);

      return {
        id: compra.id,
        total: compra.total,
        ...fechaHoraTijuana(compra.fechaYHora)
      };

    });

    agruparCompras[detalle.compra].compra = resultadoFormateoCompra[0];

  }




  comprasAgrupadas.value = Object.values(agruparCompras)
*/


export function hacerGruposVentas(rango: any, tipo: 'venta' | 'compra' | 'utilidad', limite : number | null) {
  const datos = ref<any[]>([])
  const cargando = ref(false)
  const error = ref<string | null>(null)

  async function cargar() {
    cargando.value = true
    error.value = null
    try {
      
      if(tipo == 'venta'){
        const filas = await ventaServicesDB.obtenerParaMandarAgrupar({ ...rango.value, limite });
        datos.value = agruparVentas(filas, 'venta');
      }
      
      if(tipo == 'compra'){
        const filas = await compraServicesDB.obtenerParaMandarAgrupar({ ...rango.value, limite });
        datos.value = agruparVentas(filas, 'compra');
      }

      if(tipo == 'utilidad'){
        const filas = await utilidadServiceDB.filtrarPorFecha({ ...rango.value, limite });
        datos.value = filas;
        
      }


    
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Error desconocido'
    } finally {
      cargando.value = false
    }
  }

  watch(rango, cargar, { immediate: true, deep: true })

  return { datos, cargando, error, recargar: cargar }
}