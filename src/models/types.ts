export interface Producto {
    id: number
    nombre: string
    precio: number
    stock?: number 
    descripcion?: string
}

export interface Venta {
    id: number
    total: number
    notas?: string
    fechaYHora: string
    
}

export interface Materia {
    id: number
    nombre: string
    costo: number
    descripcion?: string
}

export interface Compra {
    id: number
    total: number
    notas?: string
    fechaYHora: string
}

export interface DetalleVenta {
    id: number
    venta: number
    producto: number
    cantidad: number
    subtotal: number
    precio_unitario: number
}

export interface DetalleCompra {
    id: number
    compra: number
    materia: number
    cantidad: number
    subtotal: number
    costo_unitario: number

}

// export interface UtilidadBruta{
//     id: number
//     venta: Venta
//     compra: Compra
//     utilidad: number
//     margen: number
//     fecha: string
//     hora: string
// }
export interface UtilidadPeriodo {
id: number
  venta: string
  compra: string
  fechaInicio: string
  fechaFin: string
  totalVentas: number
  totalCompras: number
  utilidad: number      // totalVentas - totalCompras
  margen: number         // (utilidad / totalVentas) × 100
  fechaCreacion: string
}