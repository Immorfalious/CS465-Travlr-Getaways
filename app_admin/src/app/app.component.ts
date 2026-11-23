import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
@Component({ selector: 'app-root', standalone: true, imports: [CommonModule, RouterLink, RouterOutlet], template: `
<nav class="navbar navbar-dark bg-dark"><div class="container"><a class="navbar-brand" routerLink="/">Travlr Getaways - Admin</a><div class="d-flex gap-2"><a class="btn btn-outline-light btn-sm" href="http://localhost:3000/travel" target="_blank" rel="noopener">Public Website</a><button class="btn btn-outline-light btn-sm" *ngIf="auth.isAdmin" (click)="logout()">Logout</button></div></div></nav>
<main class="container py-4"><router-outlet></router-outlet></main>` })
export class AppComponent {
  constructor(public auth: AuthService, private router: Router) {}
  logout(): void { this.auth.logout(); this.router.navigate(['/login']); }
}
