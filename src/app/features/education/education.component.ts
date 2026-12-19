import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { AppIcon } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [SectionHeaderComponent, AppIcon],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
})
export class EducationComponent {
  protected readonly portfolio = inject(PortfolioService);
}
