
import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  
products: Product[] = [
  {
    id: 1,
    name: 'Dell Laptop',
    description: 'High performance laptop for work and daily tasks',
    price: 850,
    category: 'Laptops',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=80',
    isAvailable: true,
    discount: 0.15
  },
  {
    id: 2,
    name: 'HP Laptop',
    description: 'Lightweight laptop with excellent performance',
    price: 950,
    category: 'Laptops',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=500&q=80',
    isAvailable: true,
    discount: 0.10
  },
  {
    id: 3,
    name: 'Samsung Smartphone',
    description: 'Latest Samsung smartphone with advanced camera',
    price: 600,
    category: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=500&q=80',
    isAvailable: true,
    discount: 0.20
  },
  {
    id: 4,
    name: 'iPhone',
    description: 'Premium smartphone with a powerful processor',
    price: 1000,
    category: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=500&q=80',
    isAvailable: false,
    discount: 0
  },
  {
    id: 5,
    name: 'Wireless Headphones',
    description: 'High quality wireless headphones',
    price: 120,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80',
    isAvailable: true,
    discount: 0.10
  },
  {
    id: 6,
    name: 'Mechanical Keyboard',
    description: 'Mechanical keyboard for comfortable typing',
    price: 75,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80',
    isAvailable: true,
    discount: 0
  },
  {
    id: 7,
    name: 'Smart Watch',
    description: 'Smart watch to track fitness and daily activity',
    price: 180,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80',
    isAvailable: true,
    discount: 0.15
  },
  {
    id: 8,
    name: 'Gaming Mouse',
    description: 'RGB gaming mouse with adjustable sensitivity',
    price: 50,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=500&q=80',
    isAvailable: true,
    discount: 0.05
  },
  {
    id: 9,
    name: 'Gaming Controller',
    description: 'Wireless controller for an immersive gaming experience',
    price: 90,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=500&q=80',
    isAvailable: false,
    discount: 0
  },
  {
    id: 10,
    name: 'Gaming Monitor',
    description: 'Full HD gaming monitor with a smooth display',
    price: 320,
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=80',
    isAvailable: true,
    discount: 0.20
  },
  {
    id: 11,
    name: 'Coffee Machine',
    description: 'Modern coffee machine for home use',
    price: 250,
    category: 'Home Appliances',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=80',
    isAvailable: true,
    discount: 0.10
  },
  {
    id: 12,
    name: 'Air Fryer',
    description: 'Digital air fryer for easy and healthy cooking',
    price: 170,
    category: 'Home Appliances',
    image: 'https://images.unsplash.com/photo-1648132261091-6f6a8e5b7c9a?auto=format&fit=crop&w=500&q=80',
    isAvailable: true,
    discount: 0
  }
];


  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    const index = this.products.findIndex(product => product.id === id);

    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(product => product.id !== id);
  }


  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  getProductCount(): Observable<{ total: number; available: number }> {
  const total = this.products.length;
  const available = this.products.filter(product => product.isAvailable).length;

  return of({ total, available });
}

}
