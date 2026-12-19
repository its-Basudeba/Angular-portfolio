import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { AppIcon } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-social',
  standalone: true,
  imports: [SectionHeaderComponent, AppIcon],
  templateUrl: './social.component.html',
  styleUrl: './social.component.scss',
})
export class SocialComponent {
  protected readonly portfolio = inject(PortfolioService);
}
