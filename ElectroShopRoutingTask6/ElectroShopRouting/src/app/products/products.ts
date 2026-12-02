import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

  productService = inject(ProductService);
  router = inject(Router);

  products: Product[] = [];

  ngOnInit() {
  this.productService.getProductsObservable().subscribe(data => {
    this.products = data;
  });
}

  openDetails(id: number) {
    this.router.navigate(['/products', id]);
  }

  deleteProduct(id: number) {
    this.productService.deleteProduct(id);
    this.products = this.productService.getProducts();
  }

}