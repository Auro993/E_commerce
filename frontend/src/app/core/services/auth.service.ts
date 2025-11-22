import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({providedIn:'root'})
export class AuthService {
  private base = `${environment.apiUrl}/users`;
  private currentUser$ = new BehaviorSubject<User | null>(this.getStoredUser());
  constructor(private http: HttpClient) {}

  private getStoredUser(): User | null {
    const s = localStorage.getItem('ecom_user');
    return s ? JSON.parse(s) : null;
  }

  login(credentials: { email: string, password: string }): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/auth/login`, credentials)
      .pipe(tap(res => {
        if (res && res.token) {
          const user: User = { ...res.user, token: res.token };
          localStorage.setItem('ecom_user', JSON.stringify(user));
          this.currentUser$.next(user);
        }
      }));
  }

  register(payload: { name: string; email: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.base}`, payload);
  }

  logout() {
    localStorage.removeItem('ecom_user');
    this.currentUser$.next(null);
  }

  get currentUser() { return this.currentUser$.asObservable(); }
  getToken() { const u = this.getStoredUser(); return u?.token || null; }
}
