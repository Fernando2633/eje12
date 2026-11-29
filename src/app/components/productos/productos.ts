import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { Productos as ProductosService } from '../../core/services/productos';
import { Producto } from '../../core/models/interfaces';

@Component({
  selector: 'app-productos',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos {
  private productosService = inject(ProductosService);
  productos = this.productosService.productos;

  // Formulario
  nombre: string = '';
  descripcion: string = '';
  precio: number | null = null;

  editandoId: number | null = null;
  mensajeExito: string = '';
  mensajeError: string = '';

  guardarProducto(): void {
    if (!this.nombre.trim() || this.precio === null || this.precio < 0) {
      this.mensajeError = 'Por favor completa el nombre y un precio válido.';
      this.mensajeExito = '';
      return;
    }

    if (this.editandoId !== null) {
      // Actualizar existente
      this.productosService.actualizarProducto(this.editandoId, {
        nombre: this.nombre.trim(),
        descripcion: this.descripcion.trim(),
        precio: Number(this.precio)
      });
      this.mostrarMensaje('Producto actualizado exitosamente.');
      this.cancelarEdicion();
    } else {
      // Crear nuevo
      this.productosService.crearProducto({
        nombre: this.nombre.trim(),
        descripcion: this.descripcion.trim(),
        precio: Number(this.precio)
      });
      this.mostrarMensaje('Producto registrado exitosamente.');
      this.limpiarFormulario();
    }
  }

  editar(producto: Producto): void {
    this.editandoId = producto.id;
    this.nombre = producto.nombre;
    this.descripcion = producto.descripcion;
    this.precio = producto.precio;
    this.mensajeError = '';
  }

  cancelarEdicion(): void {
    this.editandoId = null;
    this.limpiarFormulario();
  }

  eliminar(id: number): void {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productosService.eliminarProducto(id);
      if (this.editandoId === id) {
        this.cancelarEdicion();
      }
      this.mostrarMensaje('Producto eliminado correctamente.');
    }
  }

  private limpiarFormulario(): void {
    this.nombre = '';
    this.descripcion = '';
    this.precio = null;
    this.mensajeError = '';
  }

  private mostrarMensaje(msg: string): void {
    this.mensajeExito = msg;
    this.mensajeError = '';
    setTimeout(() => {
      this.mensajeExito = '';
    }, 3000);
  }
}
