import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { AppIcon } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [SectionHeaderComponent, AppIcon],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss',
})
export class CertificationsComponent {
  protected readonly portfolio = inject(PortfolioService);
}
