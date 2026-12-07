
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService, CartItem, Order } from '../services/product.service';

@Component({
  selector: 'app-checkout',
  standalone: false,
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout implements OnInit {

  productService = inject(ProductService);
  router = inject(Router);

  cartItems: CartItem[] = [];
  totalPrice: number = 0;

  customerName: string = '';
  email: string = '';
  phone: string = '';
  deliveryAddress: string = '';

  ngOnInit() {
    this.cartItems = this.productService.getCart();
    this.totalPrice = this.productService.getCartTotal();
  }

  placeOrder() {

    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const order: Order = {
      customerName: this.customerName,
      email: this.email,
      phone: this.phone,
      deliveryAddress: this.deliveryAddress,

      products: JSON.stringify(
        this.cartItems.map(item => ({
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price
        }))
      ),

      totalPrice: this.totalPrice
    };

    this.productService.placeOrder(order).subscribe({
      next: (response) => {
        this.productService.lastOrder = response;
        this.productService.clearCart();

        alert('Order placed successfully!');

        this.router.navigate(['/order-confirmation']);
      },
      error: (error) => {
        console.error(error);
        alert('Something went wrong while placing your order.');
      }
    });
  }
}
