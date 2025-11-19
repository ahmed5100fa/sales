import { Component } from '@angular/core';
import { AboutUsComponent } from "../about-us/about-us.component";
import { ProductsComponent } from "../products/products.component";
import { CategoryComponent } from "../category/category.component";
import { ContactUsComponent } from "../contact-us/contact-us.component";

@Component({
  selector: 'app-home',
  imports: [AboutUsComponent, ProductsComponent, CategoryComponent, ContactUsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
