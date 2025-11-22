import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  query = '';
  cartCount = 0;
  user: any = null;

  constructor(private router: Router, private cart: CartService, private auth: AuthService) {
    cart.getItems().subscribe(items => {
      this.cartCount = items.reduce((s:any,i:any)=>s + i.quantity, 0);
    });
    auth.currentUser.subscribe(u => this.user = u);
  }

  onSearch() {
    if (!this.query) return;
    this.router.navigate(['/search'], { queryParams: { q: this.query }});
  }
}
