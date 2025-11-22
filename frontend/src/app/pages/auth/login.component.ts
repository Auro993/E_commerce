import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';
  constructor(private auth: AuthService, private router: Router) {}
  login() {
    this.auth.login({ email: this.email, password: this.password }).subscribe(() => {
      this.router.navigate(['/']);
    }, err => alert('Login failed: ' + (err?.error?.message || err.message)));
  }
}
