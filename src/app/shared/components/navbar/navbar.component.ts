import {
  Component,
  inject,
  signal,
  HostListener,
  OnInit,
} from '@angular/core';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { AppIcon } from '../icon/icon.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [AppIcon],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  protected readonly portfolio = inject(PortfolioService);

  readonly isScrolled = signal(false);
  readonly scrollProgress = signal(0);
  readonly isMobileMenuOpen = signal(false);

  ngOnInit(): void {
    this.updateScroll();
  }

  @HostListener('window:scroll')
  updateScroll(): void {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    this.isScrolled.set(scrollY > 20);

    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (docHeight > 0) {
      const progress = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      this.scrollProgress.set(progress);
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((open) => !open);
    if (this.isMobileMenuOpen()) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
    document.body.style.overflow = '';
  }

  navigate(targetId: string): void {
    this.closeMobileMenu();
    this.portfolio.scrollToSection(targetId);
  }
}
