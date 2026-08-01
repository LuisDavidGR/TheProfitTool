export interface Producto {
    id: number
    nombre: string
    precio: number
    stock: number
    descripcion?: string
}

export interface Venta {
    id: number
    total: number
    descripcion?: string
    fecha: string
    hora: string
    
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
    descripcion?: string
    fecha: string
    hora: string
}

export interface DetalleVenta {
    venta: Venta
    producto: Producto
    cantidad: number
    subtotal: number
}

export interface DetalleCompra {
    compra: Compra
    materia: Materia
    cantidad: number
    subtotal: number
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
  fechaInicio: string
  fechaFin: string
  totalVentas: number
  totalCompras: number
  utilidad: number      // totalVentas - totalCompras
  margen: number         // (utilidad / totalVentas) × 100
  fecha: string
  hora: string
}