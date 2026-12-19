import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { AppIcon } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SectionHeaderComponent, AppIcon],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  protected readonly portfolio = inject(PortfolioService);

  getCategoryIcon(title: string): string {
    switch (title) {
      case 'Programming Languages':
        return 'terminal';
      case 'Frontend Development':
        return 'layers';
      case 'Backend Development':
        return 'server';
      case 'Databases':
        return 'database';
      case 'Developer Tools':
        return 'code';
      case 'Core Computer Science':
        return 'book-open';
      default:
        return 'sparkles';
    }
  }
}
