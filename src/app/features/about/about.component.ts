import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { AppIcon } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [AppIcon],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly portfolio = inject(PortfolioService);

  readonly stats = [
    { label: 'Degree', value: 'B.Tech CSE', sub: 'GITA Autonomous' },
    { label: 'Academic Merit', value: '86%', sub: 'Diploma Honours' },
    { label: 'Engineering Projects', value: '05', sub: 'Full-Stack & AI' },
    { label: 'Focus', value: 'Full-Stack', sub: 'Angular / React / Node' },
  ];
}
