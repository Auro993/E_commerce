import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-search-results',
  templateUrl: './search-results.component.html'
})
export class SearchResultsComponent implements OnInit {
  q = '';
  results: any[] = [];
  constructor(private route: ActivatedRoute, private ps: ProductService) {}
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.q = params['q'] || '';
      if (this.q) this.ps.search(this.q).subscribe(r => this.results = r);
    });
  }
}
