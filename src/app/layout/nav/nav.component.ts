import { CommonModule, NgClass } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css'],
  imports:[NgClass , CommonModule]
})
export class NavComponent {
  isMenuOpen: boolean = false;
  darkModeStatus: boolean = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleDarkMode() {
    this.darkModeStatus = !this.darkModeStatus;
  }
}
