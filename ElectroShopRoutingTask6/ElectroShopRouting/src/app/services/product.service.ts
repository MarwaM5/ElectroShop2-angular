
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
      name: 'Laptop',
      description: 'High performance laptop',
      price: 750,
      category: 'Computers',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=80',
      isAvailable: true,
      discount: 15
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Latest smartphone',
      price: 450,
      category: 'Phones',
      image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=500&q=80',
      isAvailable: true,
      discount: 10
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Wireless headphones',
      price: 80,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80',
      isAvailable: true,
      discount: 5
    },
    {
      id: 4,
      name: 'Smart Watch',
      description: 'Fitness smart watch',
      price: 120,
      category: 'Wearables',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80',
      isAvailable: true,
      discount: 20
    },
    {
      id: 5,
      name: 'Keyboard',
      description: 'Mechanical keyboard',
      price: 45,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80',
      isAvailable: false,
      discount: 0
    },
    {
      id: 6,
      name: 'Gaming Mouse',
      description: 'RGB gaming mouse',
      price: 35,
      category: 'Accessories',
      image: 'https://imgs.search.brave.com/4HAUvaAT_Y00SA3ZfXm-98QEcqYqNcuwTcfYl1u_lMs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tcGhv/dG8vcmdiLWdhbWlu/Zy1tb3VzZV8xMzI3/MDQ2LTEyNzc4Lmpw/Zz9nYT1HQTEuMS41ODk4NDgzMy4xNzgxMjc5ODcyJnNlbXQ9YWlzX2h5YnJpZCZ3PTc0MCZxPTgw',
      isAvailable: true,
      discount: 5
    },
    {
      id: 7,
      name: 'Monitor',
      description: 'Full HD monitor',
      price: 220,
      category: 'Computers',
      image: 'https://imgs.search.brave.com/Y9AM-WAWcTmgTR94aN4ZVraIMaEp5x1P_zMvBM9Bzuw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFVYWFMcmx1OUwu/anBn',
      isAvailable: false,
      discount: 0
    },
    {
      id: 8,
      name: 'Tablet',
      description: 'Portable tablet',
      price: 300,
      category: 'Devices',
      image: 'https://imgs.search.brave.com/c9obQlM5HHMmASu_LuLnddbcVn0D4zXzTrZvVQTVCEc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9waXNj/ZXMuYmJ5c3RhdGljLmNvbS9pbWFnZTIvQmVzdEJ1eV9VUy9pbWFnZXMvcHJvZHVjdHMvNmZiYmI4NGQtZGM4OC00N2FkLWJkZTQtZTQ5N2U2NDU0NjQ3LmpwZw',
      isAvailable: true,
      discount: 10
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
