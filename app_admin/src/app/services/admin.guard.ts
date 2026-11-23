import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
export const adminGuard = () => inject(AuthService).isAdmin || inject(Router).createUrlTree(['/login']);
