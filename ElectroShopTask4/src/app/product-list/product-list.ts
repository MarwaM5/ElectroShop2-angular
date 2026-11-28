import { Component } from '@angular/core';


interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  isAvailable: boolean;
  discount: number;
  image: string;
}

@Component({
  selector: 'app-product-list',
  standalone: false,
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {


  orderStatus = 'Pending';
  selectedCategory = 'All Products';


  // Products array
  products: Product[] = [
    {
      id: 1,
      name: "Laptop",
      price: 850,
      category: "Electronics",
      isAvailable: true,
      discount: 15,
      image: "https://imgs.search.brave.com/n-pG-DMC9L076B65P_FTaxPFpRl_2DXehAvwiaj6ckE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Y25ldC5jb20vd3At/Y29udGVudC91cGxv/YWRzL3NpdGVzLzIv/UmF6ZXItQmxhZGUt/MTgtb3ZlcnZpZXcu/anBlZw"
    },
    {
      id: 2,
      name: "Smartphone",
      price: 450,
      category: "Electronics",
      isAvailable: true,
      discount: 0,
      image: "https://imgs.search.brave.com/UmweF-HdKWPRk296nXnn6jgsjFbEhmWJq2YO26DNdNg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/emRuZXQuY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy9zaXRlcy8z/L0RTQzAwODUzLmpw/ZWc"
    },
    {
      id: 3,
      name: "Headphones",
      price: 120,
      category: "Accessories",
      isAvailable: false,
      discount: 10,
      image: "https://imgs.search.brave.com/qDeJlUyjedwQMWn--XoL-OAc08bDDUQUj9IHJ7s5ZaQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjEtTFR5UmhWdkwu/anBn"
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 180,
      category: "Accessories",
      isAvailable: true,
      discount: 20,
      image: "https://imgs.search.brave.com/ZxuHh35DdkygpvAPBSa4ECASlVXFdZeajVeqIGDiFFU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuZmllLmZ1dHVy/ZWNkbi5uZXQvbW9k/ZWxzL2JhNmE5MDM4/OGJkZThjMzVhZTg3/YTU2NDYzZmVmYjZh/NDg5ZjdlZDUuanBn"
    },
    {
      id: 5,
      name: "Tablet",
      price: 300,
      category: "Electronics",
      isAvailable: false,
      discount: 5,
      image: "https://imgs.search.brave.com/XNiekxOFcOMwj57zrmoU2DCOXGRIhATAa1i7SPoO__U/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuZnJhdmVnYS5j/b20vZjMwMC80OTg3/MjRkZmY3MjVhY2Qx/YTQxNzBmNDk1MDgy/ZmU5ZS5qcGc"
    },
    {
      id: 6,
      name: "Keyboard",
      price: 65,
      category: "Accessories",
      isAvailable: true,
      discount: 0,
      image: "https://imgs.search.brave.com/jPC765aNNU620HyH3OK4qI8jZ-kn7V7WHfAehvwp5nw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYW5o/YXR0YW5wcm9kdWN0/cy51cy9jZG4vc2hv/cC9wcm9kdWN0cy8x/ODA2MDNoaWdoXzEz/LTEuanBnP3Y9MTY3/MzI5MjE1NiZ3aWR0/aD0yMDAw"
    },
    {
      id: 7,
      name: "Gaming Mouse",
      price: 45,
      category: "Accessories",
      isAvailable: true,
      discount: 10,
      image: "https://imgs.search.brave.com/6VPeAnQJezM2ji09DwXfJfuRvINFlhMNWrOPf2YtFNM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFBY1QwWnVPM0wu/anBn"
    },
    {
      id: 8,
      name: "Monitor",
      price: 220,
      category: "Electronics",
      isAvailable: false,
      discount: 0,
      image: "https://imgs.search.brave.com/zs-6RD4S3oRcHnKnqjbSUZBwAloP4Pl4Fgo7Kr20SWM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFjWVExZE81eEwu/anBn"
    }

    
  ];


  buyNow(productName: string) {
  alert(productName + ' added to cart!');
}

}
