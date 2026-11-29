import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Productos } from '../../core/services/productos';
import { Categorias } from '../../core/services/categorias';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private productosService = inject(Productos);
  private categoriasService = inject(Categorias);

  productos = this.productosService.productos;
  totalProductos = this.productosService.getTotalProductos();
  totalCategorias = this.categoriasService.getTotalCategorias();

  // Movimientos recientes basados en los productos
  ultimosMovimientos = [
    { nombre: 'Laptop Lenovo', fecha: '15/11/2026 09:24', estado: 'Activo' },
    { nombre: 'Mouse inalámbrico', fecha: '15/11/2026 08:50', estado: 'Activo' },
    { nombre: 'Teclado mecánico', fecha: '14/11/2026 17:32', estado: 'Activo' }
  ];
}
