import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {

  productService = inject(ProductService);

  products: Product[] = [];
  categories: string[] = [];
  selectedCategory: string = '';
  selectedProducts: Product[] = [];

  ngOnInit() {

    this.productService.getProductsObservable().subscribe(products => {

      this.products = products;

      this.categories = [
        ...new Set(products.map(product => product.category))
      ];

      if (this.categories.length > 0) {
        this.selectCategory(this.categories[0]);
      }

    });

  }

  selectCategory(category: string) {

    this.selectedCategory = category;

    this.selectedProducts = this.products.filter(
      product => product.category === category
    );

  }

  getCategoryCount(category: string): number {

    return this.products.filter(
      product => product.category === category
    ).length;

  }

}