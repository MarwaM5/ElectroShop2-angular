import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {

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
    this.productService.deleteProduct(id).subscribe(() => {
      this.products = this.products.filter(product => product.id !== id);
    });
  }

  addToCart(product: Product) {
  this.productService.addToCart(product);
  alert('Product added to cart successfully!');
}

}