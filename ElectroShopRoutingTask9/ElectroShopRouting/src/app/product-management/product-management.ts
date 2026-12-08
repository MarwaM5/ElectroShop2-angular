
import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css'
})
export class ProductManagement implements OnInit {

  productService = inject(ProductService);

  products: Product[] = [];

  selectedProduct: Product | null = null;

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.productService.getProductsObservable().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (error) => {
        console.log(error);
        alert('Error loading products!');
      }
    });
  }

  editProduct(id: number) {

    this.productService.getProductById(id).subscribe({
      next: (data) => {
        this.selectedProduct = { ...data };
      },
      error: (error) => {
        console.log(error);
        alert('Error loading product details!');
      }
    });

  }

  updateProduct() {

    if (this.selectedProduct) {

      this.productService.updateProduct(this.selectedProduct).subscribe({
        next: (data) => {
          alert('Product updated successfully!');
          this.selectedProduct = null;
          this.getProducts();
        },
        error: (error) => {
          console.log(error);
          alert('Error updating product!');
        }
      });

    }

  }

  deleteProduct(id: number) {

    if (confirm('Are you sure you want to delete this product?')) {

      this.productService.deleteProduct(id).subscribe({
        next: () => {
          alert('Product deleted successfully!');
          this.products = this.products.filter(
            product => product.id !== id
          );
        },
        error: (error) => {
          console.log(error);
          alert('Error deleting product!');
        }
      });

    }

  }

}
