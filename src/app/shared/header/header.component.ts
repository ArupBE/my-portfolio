
import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  themeService = inject(ThemeService);

  menuOpen = signal(false);

  navLinks = [
    { name: 'Home', link: '/' },
    { name: 'About', link: '/about' },
    { name: 'Experience', link: '/experience' },
    { name: 'Skills', link: '/skills' },
    { name: 'Projects', link: '/projects' },
    { name: 'Education', link: '/education' },
    { name: 'Certificates', link: '/certificates' },
    { name: 'Contact', link: '/contact' }
  ];

  toggleMenu(): void {
    this.menuOpen.update(value => !value);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

}
