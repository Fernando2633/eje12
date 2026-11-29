import { Injectable, signal } from '@angular/core';
import { Categoria } from '../models/interfaces';

@Injectable({
  providedIn: 'root',
})
export class Categorias {
  private readonly storageKey = 'admin_categorias';

  private categoriasSignal = signal<Categoria[]>(this.cargarIniciales());
  categorias = this.categoriasSignal.asReadonly();

  private cargarIniciales(): Categoria[] {
    const guardadas = localStorage.getItem(this.storageKey);
    if (guardadas) {
      try {
        return JSON.parse(guardadas);
      } catch (e) {
        console.error('Error al parsear categorías', e);
      }
    }

    const iniciales: Categoria[] = [
      { id: 1, nombre: 'Computadoras', descripcion: 'Equipos portátiles y de escritorio', estado: 'Activo' },
      { id: 2, nombre: 'Periféricos', descripcion: 'Mouses, teclados, auriculares y micrófonos', estado: 'Activo' },
      { id: 3, nombre: 'Almacenamiento', descripcion: 'Discos duros SSD, memorias USB y micro SD', estado: 'Activo' },
      { id: 4, nombre: 'Monitores', descripcion: 'Pantallas gamer, de oficina y accesorios', estado: 'Activo' }
    ];

    this.guardarEnStorage(iniciales);
    return iniciales;
  }

  private guardarEnStorage(lista: Categoria[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(lista));
  }

  getCategorias(): Categoria[] {
    return this.categoriasSignal();
  }

  getCategoria(id: number): Categoria | undefined {
    return this.categoriasSignal().find(c => c.id === id);
  }

  crearCategoria(categoria: Omit<Categoria, 'id'>): Categoria {
    const lista = this.categoriasSignal();
    const nuevoId = lista.length > 0 ? Math.max(...lista.map(c => c.id)) + 1 : 1;

    const nueva: Categoria = {
      ...categoria,
      id: nuevoId,
      estado: categoria.estado || 'Activo'
    };

    const actualizada = [nueva, ...lista];
    this.categoriasSignal.set(actualizada);
    this.guardarEnStorage(actualizada);
    return nueva;
  }

  actualizarCategoria(id: number, datos: Partial<Categoria>): boolean {
    const lista = this.categoriasSignal();
    const index = lista.findIndex(c => c.id === id);
    if (index === -1) return false;

    const actualizada = [...lista];
    actualizada[index] = { ...actualizada[index], ...datos };
    this.categoriasSignal.set(actualizada);
    this.guardarEnStorage(actualizada);
    return true;
  }

  eliminarCategoria(id: number): boolean {
    const lista = this.categoriasSignal();
    const filtrada = lista.filter(c => c.id !== id);
    if (filtrada.length === lista.length) return false;

    this.categoriasSignal.set(filtrada);
    this.guardarEnStorage(filtrada);
    return true;
  }

  getTotalCategorias(): number {
    const base = 8;
    return base + this.categoriasSignal().length;
  }
}
