import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  items: any[] = [];
  subtotal = 0;
  constructor(private cart: CartService, private router: Router) {}
  ngOnInit() {
    this.cart.getItems().subscribe(items => {
      this.items = items;
      this.subtotal = items.reduce((s:any,i:any)=>s + i.product.price * i.quantity, 0);
    });
  }
  update(item:any, qty:number) { this.cart.update(item.product.id, qty); }
  remove(item:any) { this.cart.remove(item.product.id); }
  checkout() { this.router.navigate(['/checkout']); }
}
