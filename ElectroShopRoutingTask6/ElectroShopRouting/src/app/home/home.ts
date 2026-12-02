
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

  ngOnInit() {
    this.featuredProducts = this.productService.getProducts().slice(0, 3);

    this.productService.getProductCount().subscribe(count => {
      this.totalProducts = count.total;
      this.availableProducts = count.available;
    });
  }

}
