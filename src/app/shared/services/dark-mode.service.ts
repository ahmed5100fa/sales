import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class DarkModeService {
  private darkModeEnabled = false;

  constructor(@Inject(PLATFORM_ID) private platformId: any) {
    if (isPlatformBrowser(this.platformId)) {
      this.darkModeEnabled = localStorage.getItem('darkMode') === 'true';
      if (this.darkModeEnabled) {
        document.documentElement.classList.add('dark');
      }
    }
  }

  toggleDarkMode() {
    if (isPlatformBrowser(this.platformId)) {
      this.darkModeEnabled = !this.darkModeEnabled;
      localStorage.setItem('darkMode', this.darkModeEnabled.toString());

      if (this.darkModeEnabled) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }

  isDarkMode() {
    return this.darkModeEnabled;
  }
}
