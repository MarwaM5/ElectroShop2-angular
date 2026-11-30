import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isAvailable: boolean;
  discount: number;
}

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

  products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'High-performance laptop',
      price: 750,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=80',
      category: 'Computers',
      isAvailable: true,
      discount: 15
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Latest smartphone',
      price: 450,
      image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=500&q=80',
      category: 'Phones',
      isAvailable: true,
      discount: 0
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Wireless headphones',
      price: 80,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80',
      category: 'Accessories',
      isAvailable: true,
      discount: 10
    },
    {
      id: 4,
      name: 'Smart Watch',
      description: 'Smart fitness watch',
      price: 120,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80',
      category: 'Wearables',
      isAvailable: true,
      discount: 20
    },
    {
      id: 5,
      name: 'Keyboard',
      description: 'Mechanical keyboard',
      price: 45,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80',
      category: 'Accessories',
      isAvailable: false,
      discount: 0
    }
  ];

  product?: Product;

  constructor(private route: ActivatedRoute, private router: Router) {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = this.products.find(p => p.id === id);

  }

  backToProducts() {
    this.router.navigate(['/products']);
  }

}