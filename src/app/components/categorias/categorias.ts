import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categorias as CategoriasService } from '../../core/services/categorias';
import { Categoria } from '../../core/models/interfaces';

@Component({
  selector: 'app-categorias',
  imports: [FormsModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css'
})
export class Categorias {
  private categoriasService = inject(CategoriasService);
  categorias = this.categoriasService.categorias;

  nombre: string = '';
  descripcion: string = '';
  editandoId: number | null = null;
  mensajeExito: string = '';
  mensajeError: string = '';

  guardarCategoria(): void {
    if (!this.nombre.trim()) {
      this.mensajeError = 'Por favor ingresa el nombre de la categoría.';
      return;
    }

    if (this.editandoId !== null) {
      this.categoriasService.actualizarCategoria(this.editandoId, {
        nombre: this.nombre.trim(),
        descripcion: this.descripcion.trim()
      });
      this.mostrarMensaje('Categoría actualizada exitosamente.');
      this.cancelarEdicion();
    } else {
      this.categoriasService.crearCategoria({
        nombre: this.nombre.trim(),
        descripcion: this.descripcion.trim()
      });
      this.mostrarMensaje('Categoría registrada exitosamente.');
      this.limpiarFormulario();
    }
  }

  editar(cat: Categoria): void {
    this.editandoId = cat.id;
    this.nombre = cat.nombre;
    this.descripcion = cat.descripcion;
    this.mensajeError = '';
  }

  cancelarEdicion(): void {
    this.editandoId = null;
    this.limpiarFormulario();
  }

  eliminar(id: number): void {
    if (confirm('¿Estás seguro de eliminar esta categoría?')) {
      this.categoriasService.eliminarCategoria(id);
      if (this.editandoId === id) {
        this.cancelarEdicion();
      }
      this.mostrarMensaje('Categoría eliminada correctamente.');
    }
  }

  private limpiarFormulario(): void {
    this.nombre = '';
    this.descripcion = '';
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
