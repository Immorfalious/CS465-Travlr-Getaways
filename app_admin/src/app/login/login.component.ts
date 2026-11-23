import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
@Component({ selector: 'app-login', standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: `
<div class="card p-4 shadow-sm mx-auto" style="max-width:470px"><h1 class="h3">Admin Login</h1>
<p>Sign in with your administrator account to manage trips.</p>
<div *ngIf="error" class="alert alert-danger">{{error}}</div>
<form (ngSubmit)="submit()"><label class="form-label" for="email">Email</label><input class="form-control mb-3" id="email" type="email" name="email" [(ngModel)]="email" required>
<label class="form-label" for="password">Password</label><input class="form-control mb-3" id="password" type="password" name="password" [(ngModel)]="password" required>
<button class="btn btn-primary" [disabled]="busy">{{busy ? 'Signing in...' : 'Login'}}</button></form>
<p class="mt-3 mb-0">Need an account? <a routerLink="/register">Register</a></p></div>` })
export class LoginComponent {
  email = ''; password = ''; error = ''; busy = false;
  constructor(private auth: AuthService, private router: Router) {}
  submit(): void { this.error = ''; this.busy = true; this.auth.login(this.email, this.password).subscribe({
    next: () => { this.busy = false; if (this.auth.isAdmin) this.router.navigate(['/']); else { this.auth.logout(); this.error = 'This account does not have administrator access.'; } },
    error: err => { this.busy = false; this.error = err.error?.message || 'Could not sign in.'; }
  }); }
}
