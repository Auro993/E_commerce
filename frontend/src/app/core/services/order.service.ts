import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Order } from '../models/order.model';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({providedIn:'root'})
export class OrderService {
  private base = `${environment.apiUrl}/orders`;
  constructor(private http: HttpClient) {}
  placeOrder(order: Order): Observable<any> { return this.http.post(this.base, order); }
  getOrder(id: number) { return this.http.get(`${this.base}/${id}`); }
  getOrdersForUser(userId: number) { return this.http.get(`${this.base}/user/${userId}`); }
}
