import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Product } from '../models/product.model';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private base = `${environment.apiUrl}/products`;
  constructor(private http: HttpClient) {}
  getAll(): Observable<Product[]> { return this.http.get<Product[]>(this.base); }
  getById(id: number) { return this.http.get<Product>(`${this.base}/${id}`); }
  search(keyword: string) {
    const params = new HttpParams().set('keyword', keyword);
    return this.http.get<Product[]>(`${this.base}/search`, { params });
  }
  create(product: Product) { return this.http.post<Product>(this.base, product); }
  update(id: number, product: Product) { return this.http.put<Product>(`${this.base}/${id}`, product); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }
}
