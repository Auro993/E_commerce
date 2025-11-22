import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartKey = 'ecom_cart';
  private items$ = new BehaviorSubject<CartItem[]>(this.load());

  private load(): CartItem[] {
    try { return JSON.parse(localStorage.getItem(this.cartKey) || '[]'); } catch { return []; }
  }
  getItems() { return this.items$.asObservable(); }
  add(product: Product, qty = 1) {
    const items = this.load();
    const existing = items.find((i:any) => i.product.id === product.id);
    if (existing) existing.quantity += qty;
    else items.push({ product, quantity: qty });
    this.save(items);
  }
  update(productId: number, qty: number) {
    const items = this.load().map((i:any) => i.product.id === productId ? ({...i, quantity: qty}) : i).filter((i:any) => i.quantity > 0);
    this.save(items);
  }
  remove(productId: number) {
    const items = this.load().filter((i:any) => i.product.id !== productId);
    this.save(items);
  }
  clear() { this.save([]); }
  private save(items: CartItem[]) {
    localStorage.setItem(this.cartKey, JSON.stringify(items));
    this.items$.next(items);
  }
  getTotal() { return this.load().reduce((sum:any, i:any) => sum + i.product.price * i.quantity, 0); }
}
