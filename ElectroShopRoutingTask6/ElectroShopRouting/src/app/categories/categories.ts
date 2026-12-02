import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {

  categories = signal<string[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    setTimeout(() => {

      this.categories.set([
        'Computers',
        'Phones',
        'Accessories',
        'Wearables'
      ]);

      this.loading.set(false);

    }, 1000);
  }
}