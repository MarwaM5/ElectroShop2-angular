
import { Component, inject, OnInit } from '@angular/core';
import { ProductService, CartItem } from '../services/product.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {

  productService = inject(ProductService);

  cartItems: CartItem[] = [];
  totalPrice: number = 0;

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.productService.getCart();
    this.totalPrice = this.productService.getCartTotal();
  }

  increase(id: number) {
    this.productService.increaseQuantity(id);
    this.loadCart();
  }

  decrease(id: number) {
    this.productService.decreaseQuantity(id);
    this.loadCart();
  }

  remove(id: number) {
    this.productService.removeFromCart(id);
    this.loadCart();
  }
}
