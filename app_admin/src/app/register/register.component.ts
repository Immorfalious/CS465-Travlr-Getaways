import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
@Component({ selector: 'app-register', standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: `
<div class="card p-4 shadow-sm mx-auto" style="max-width:480px"><h1 class="h3">Create Account</h1><p>Admin accounts require the setup key provided by the site owner.</p>
<div *ngIf="error" class="alert alert-danger">{{error}}</div><form (ngSubmit)="submit()">
<label class="form-label" for="name">Name</label><input class="form-control mb-3" id="name" name="name" [(ngModel)]="name" required>
<label class="form-label" for="email">Email</label><input class="form-control mb-3" id="email" type="email" name="email" [(ngModel)]="email" required>
<label class="form-label" for="password">Password (12+ characters)</label><input class="form-control mb-3" id="password" type="password" name="password" [(ngModel)]="password" minlength="12" required>
<label class="form-label" for="setupKey">Admin Setup Key</label><input class="form-control mb-3" id="setupKey" type="password" name="setupKey" [(ngModel)]="setupKey" required>
<button class="btn btn-primary" [disabled]="busy">{{busy ? 'Creating...' : 'Register'}}</button></form>
<p class="mt-3 mb-0"><a routerLink="/login">Back to login</a></p></div>` })
export class RegisterComponent {
  name = ''; email = ''; password = ''; setupKey = ''; error = ''; busy = false;
  constructor(private auth: AuthService, private router: Router) {}
  submit(): void { this.busy = true; this.error = ''; this.auth.register(this.name, this.email, this.password, this.setupKey).subscribe({
    next: () => { this.busy = false; if (this.auth.isAdmin) this.router.navigate(['/']); else { this.auth.logout(); this.error = 'This account is not an administrator.'; } },
    error: err => { this.busy = false; this.error = err.error?.message || 'Could not register.'; }
  }); }
}
