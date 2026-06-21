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
	// venta: number
	//    producto: number   
cantidad: number
    subtotal: number
}

export interface DetalleCompra {
    compra: Compra
    materia: Materia
    cantidad: number
    subtotal: number
}

export interface UtilidadBruta{
    id: number
    venta: Venta
    producto: Producto
    fecha: string
    hora: string
}
