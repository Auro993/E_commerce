import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  featured: any[] = [];
  constructor(private ps: ProductService) {}
  ngOnInit() {
    this.ps.getAll().subscribe(p => this.featured = p.slice(0,8));
  }
}
