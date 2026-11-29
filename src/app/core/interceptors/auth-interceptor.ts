import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Login } from '../services/login';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const loginService = inject(Login);
  const token = loginService.obtenerToken();

  // Si existe un token, se agrega al encabezado Authorization de cada petición
  if (token) {
    const peticionConToken = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(peticionConToken);
  }

  return next(req);
};
