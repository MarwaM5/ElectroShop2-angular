import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {

  productService = inject(ProductService);
  router = inject(Router);

  newProduct: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    isAvailable: true,
    discount: 0
  };

addProduct() {

  const products = this.productService.getProducts();

  this.newProduct.id = Math.max(...products.map(p => p.id)) + 1;

  this.productService.addProduct({ ...this.newProduct });

  this.router.navigate(['/products']);

}

}