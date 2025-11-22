import { Component } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  address: any = { fullName:'', address:'', city:'', postalCode:'', country:'', phone:'' };
  paymentMethod = 'COD';
  items: any[] = [];
  constructor(private cart: CartService, private orderService: OrderService, private router: Router) {
    cart.getItems().subscribe(i => this.items = i);
  }

  placeOrder() {
    const order = {
      items: this.items.map(i => ({ productId: i.product.id, price: i.product.price, quantity: i.quantity, name: i.product.name })),
      total: this.items.reduce((s:any,i:any)=>s + i.product.price * i.quantity, 0),
      shippingAddress: this.address,
      paymentMethod: this.paymentMethod
    };
    this.orderService.placeOrder(order).subscribe((res:any) => {
      const id = res?.id || res?.orderId;
      this.cart.clear();
      this.router.navigate(['/order-confirmation', id]);
    }, err => {
      alert('Order failed: ' + (err?.error?.message || err.message));
    });
  }
}
