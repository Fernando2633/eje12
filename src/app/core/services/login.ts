import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Login {
  private http = inject(HttpClient);
  private router = inject(Router);

  // URL de la API de libros con seguridad o backend de autenticación
  private apiUrl = 'https://proyecto-02-api-libros-con-seguridad.onrender.com/';

  // Señal con el usuario actual
  usuarioActual = signal<string>(this.obtenerUsuarioAlmacenado() || 'Administrador');

  // Iniciar sesión
  login(usuario: string = 'admin', contrasena: string = '123456'): boolean {
    if (!usuario.trim() || !contrasena.trim()) {
      return false;
    }

    // Token simulado o proveniente de backend
    const token = 'jwt_token_' + Math.random().toString(36).substring(2) + Date.now();
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', usuario);
    this.usuarioActual.set(usuario);

    return true;
  }

  // Cerrar sesión
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    this.usuarioActual.set('Administrador');
    this.router.navigate(['/login']);
  }

  // Verifica si el usuario está autenticado (para AuthGuard)
  estaAutenticado(): boolean {
    return !!this.obtenerToken();
  }

  // Obtiene el token almacenado
  obtenerToken(): string | null {
    return localStorage.getItem('token');
  }

  private obtenerUsuarioAlmacenado(): string | null {
    return localStorage.getItem('usuario');
  }
}
