import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
interface AuthResponse { token: string; user: { name: string; email: string; role: string }; }
@Injectable({ providedIn: 'root' })
export class AuthService {
  private endpoint = 'http://localhost:3000/api';
  constructor(private http: HttpClient) {}
  get token(): string | null { return sessionStorage.getItem('travlr_token'); }
  get isAdmin(): boolean { return !!this.token && sessionStorage.getItem('travlr_role') === 'admin'; }
  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.endpoint}/login`, { email, password }).pipe(tap(data => this.save(data)));
  }
  register(name: string, email: string, password: string, setupKey: string) {
    return this.http.post<AuthResponse>(`${this.endpoint}/register`, { name, email, password, setupKey: setupKey || undefined }).pipe(tap(data => this.save(data)));
  }
  logout(): void { sessionStorage.removeItem('travlr_token'); sessionStorage.removeItem('travlr_role'); }
  private save(data: AuthResponse): void { sessionStorage.setItem('travlr_token', data.token); sessionStorage.setItem('travlr_role', data.user.role); }
}
