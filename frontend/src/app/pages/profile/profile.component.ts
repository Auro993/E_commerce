import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {
  user: any = null;
  orders: any[] = [];
  constructor(private auth: AuthService, private orderService: OrderService) {}
  ngOnInit() {
    this.auth.currentUser.subscribe(u => {
      this.user = u;
      if (u?.id) {
        this.orderService.getOrdersForUser(u.id as number).subscribe((res:any) => this.orders = res || []);
      }
    });
  }
}
