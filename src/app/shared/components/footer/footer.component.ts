import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { AppIcon } from '../icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [AppIcon],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly portfolio = inject(PortfolioService);

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollToSection(id: string): void {
    this.portfolio.scrollToSection(id);
  }
}
