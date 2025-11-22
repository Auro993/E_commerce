import { Component } from '@angular/core';
@Component({
  selector: 'app-footer',
  template: `
  <footer class="bg-light text-center text-lg-start mt-4">
    <div class="text-center p-3">
      © {{year}} Ecommerce App - Contact: support@example.com
    </div>
  </footer>
  `
})
export class FooterComponent {
  year = new Date().getFullYear();
}
