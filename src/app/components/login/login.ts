import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Login as LoginService } from '../../core/services/login';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private loginService = inject(LoginService);
  private router = inject(Router);

  usuario: string = '';
  contrasena: string = '';
  error: string = '';
  cargando: boolean = false;

  onSubmit(): void {
    if (!this.usuario.trim() || !this.contrasena.trim()) {
      this.error = 'Por favor, completa todos los campos requeridos.';
      return;
    }

    this.cargando = true;
    this.error = '';

    setTimeout(() => {
      const exitoso = this.loginService.login(this.usuario, this.contrasena);
      this.cargando = false;

      if (exitoso) {
        this.router.navigate(['/home']);
      } else {
        this.error = 'Credenciales inválidas. Intente de nuevo.';
      }
    }, 400);
  }
}
