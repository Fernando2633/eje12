export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  fecha?: string;
  estado?: string;
}

export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string;
  totalProductos?: number;
  estado?: string;
}
