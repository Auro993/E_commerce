import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html'
})
export class ShopComponent implements OnInit {
  products: any[] = [];
  constructor(private ps: ProductService, private cart: CartService) {}
  ngOnInit() { this.load(); }
  load() { this.ps.getAll().subscribe(p => this.products = p); }
  addToCart(p:any) { this.cart.add(p,1); }
}
