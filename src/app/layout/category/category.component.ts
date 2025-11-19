import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-category',
  imports: [CarouselModule, CommonModule],
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']  
})
export class CategoryComponent {
  items = [
    { id: 1, src: './images/ecommerce-icon-free-png.webp' },
    { id: 1, src: './images/ecommerce-icon-free-png.webp' },
    { id: 1, src: './images/ecommerce-icon-free-png.webp' },
    { id: 1, src: './images/ecommerce-icon-free-png.webp' },
    { id: 1, src: './images/ecommerce-icon-free-png.webp' },
    { id: 2, src: './images/ecommerce-icon-free-png.webp' }
  ];

  customOptions: OwlOptions = {
  loop: true,
  mouseDrag: false,
  touchDrag: false,
  pullDrag: false,
  dots: false,
  navSpeed: 300,
  navText: ['', ''],
  responsive: {
    0: {
      items: 2
    },
    400: {
      items: 2
    },
    740: {
      items: 3
    },
    940: {
      items: 4
    }
  },
  nav: true,
  autoplay: true, 
  autoplayTimeout: 3000,
  autoplayHoverPause: true
};

}
