import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  productService = inject(ProductService);

  featuredProducts: Product[] = [];

  totalProducts: number = 0;
  availableProducts: number = 0;
  discountedProducts: number = 0;

  ngOnInit() {

    this.productService.getProductsObservable().subscribe(products => {

      this.featuredProducts = products;

      // Total products
      this.totalProducts = products.length;

      // Available products
      this.availableProducts = products.filter(
        product => (product.stock ?? 0) > 0
      ).length;

      // Discounted products
      this.discountedProducts = products.filter(
        product => product.discount > 0
      ).length;

    });

  }

}