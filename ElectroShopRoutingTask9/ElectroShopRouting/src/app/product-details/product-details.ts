
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  route = inject(ActivatedRoute);
  router = inject(Router);
  productService = inject(ProductService);

  product?: Product;

  ngOnInit() {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    
    this.productService.getProductById(id).subscribe(product => {
  this.product = product;
});
  }

  getFinalPrice(): number {

    if (!this.product) {
      return 0;
    }

    return this.product.price * (1 - this.product.discount / 100);
  }

  backToProducts() {
    this.router.navigate(['/products']);
  }

}
