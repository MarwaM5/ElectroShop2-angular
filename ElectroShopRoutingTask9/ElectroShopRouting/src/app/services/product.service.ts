
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id?: string;
  customerName: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  products: string;
  totalPrice: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  http = inject(HttpClient);

  apiUrl = 'https://6b175950130972d84bdbc096.mockapi.io/api/products';

  ordersApiUrl = 'https://6b15ebd74dc1db2e1e170235.mockapi.io/orders';

  cartItems: CartItem[] = [];

  lastOrder: Order | null = null;

  getProductsObservable(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }


  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}?category=${category}`);
  }

  updateProduct(product: Product): Observable<Product> {
  return this.http.put<Product>(
    `${this.apiUrl}/${product.id}`,
    product
  );
}


  addProduct(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  

  addToCart(product: Product) {
    const item = this.cartItems.find(
      item => item.product.id === product.id
    );

    if (item) {
      item.quantity++;
    } else {
      this.cartItems.push({
        product: product,
        quantity: 1
      });
    }
  }

  getCart(): CartItem[] {
    return this.cartItems;
  }

  increaseQuantity(id: number) {
    const item = this.cartItems.find(
      item => item.product.id === id
    );

    if (item) {
      item.quantity++;
    }
  }

  decreaseQuantity(id: number) {
    const item = this.cartItems.find(
      item => item.product.id === id
    );

    if (item && item.quantity > 1) {
      item.quantity--;
    }
  }

  removeFromCart(id: number) {
    this.cartItems = this.cartItems.filter(
      item => item.product.id !== id
    );
  }

  getCartTotal(): number {
    return this.cartItems.reduce(
      (total, item) =>
        total + (item.product.price * (1 - item.product.discount)) * item.quantity,
      0
    );
  }

  placeOrder(order: Order): Observable<Order> {
    return this.http.post<Order>(this.ordersApiUrl, order);
  }

  
  clearCart() {
    this.cartItems = [];
  }
}
