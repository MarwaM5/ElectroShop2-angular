import { Component, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  productService = inject(ProductService);

  featuredProducts: Product[] = [];

  totalProducts: number = 0;
  availableProducts: number = 0;
  discountedProducts: number = 0;

  ngOnInit() {

    // Get all products from ProductService
    this.featuredProducts = this.productService.getProducts();

    // Get total and available products
    this.productService.getProductCount().subscribe(count => {
      this.totalProducts = count.total;
      this.availableProducts = count.available;
    });

    // Count products that have discounts
    this.discountedProducts = this.productService
      .getProducts()
      .filter(product => product.discount > 0).length;
  }

}
