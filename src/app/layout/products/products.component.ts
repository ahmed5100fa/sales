import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  imports:[CommonModule]
})
export class ProductsComponent {
  allProducts = [
    { name: 'Product 1', description: 'Great product.', price: 99.99, rating: 4.5, image: 'https://via.placeholder.com/400x300' },
    { name: 'Product 2', description: 'Amazing features.', price: 129.99, rating: 4.8, image: 'https://via.placeholder.com/400x300' },
    { name: 'Product 3', description: 'Revolutionary design.', price: 89.99, rating: 4.2, image: 'https://via.placeholder.com/400x300' },
    { name: 'Product 4', description: 'Affordable quality.', price: 59.99, rating: 3.9, image: 'https://via.placeholder.com/400x300' },
    { name: 'Product 5', description: 'Premium experience.', price: 199.99, rating: 5, image: 'https://via.placeholder.com/400x300' },
    { name: 'Product 6', description: 'Must-have product.', price: 149.99, rating: 4.7, image: 'https://via.placeholder.com/400x300' },
    { name: 'Product 7', description: 'Top quality.', price: 120.00, rating: 4.6, image: 'https://via.placeholder.com/400x300' },
    { name: 'Product 8', description: 'Best design.', price: 89.99, rating: 4.3, image: 'https://via.placeholder.com/400x300' },
    { name: 'Product 9', description: 'Superb features.', price: 159.99, rating: 4.9, image: 'https://via.placeholder.com/400x300' },
    { name: 'Product 10', description: 'Top-rated product.', price: 199.99, rating: 5, image: 'https://via.placeholder.com/400x300' }
  ];

  displayedProducts = this.allProducts.slice(0, 6);
  showAll = false;

  toggleProducts() {
    this.displayedProducts = this.allProducts;
    this.showAll = true;
  }

  showOneProduct() {
    this.displayedProducts = this.allProducts.slice(0, 6);
    this.showAll = false;
  }
  
  getStars(rating: number) {
    const fullStars = Math.floor(rating);
    return Array(fullStars).fill(1);
  }
}
