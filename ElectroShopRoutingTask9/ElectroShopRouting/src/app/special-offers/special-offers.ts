
import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers implements OnInit {

  productService = inject(ProductService);

  offerProducts: Product[] = [];

  ngOnInit() {

    this.productService.getProductsObservable().subscribe(products => {
      this.offerProducts = products.filter(product => product.discount > 0);
    });

  }

  getFinalPrice(product: Product): number {
    return product.price * (1 - product.discount / 100);
  }

}