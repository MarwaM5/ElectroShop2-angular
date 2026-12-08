
import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.css',
})
export class OrderConfirmation {

  productService = inject(ProductService);

  order = this.productService.lastOrder;

  parseProducts(products: string) {
  return JSON.parse(products);
}

}
