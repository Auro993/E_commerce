import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  constructor(private auth: AuthService, private router: Router) {}
  register() {
    this.auth.register({ name: this.name, email: this.email, password: this.password }).subscribe(() => {
      alert('Registration successful. Please login.');
      this.router.navigate(['/auth/login']);
    }, err => alert('Register failed: ' + (err?.error?.message || err.message)));
  }
}
