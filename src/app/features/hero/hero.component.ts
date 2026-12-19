import {
  Component,
  inject,
  AfterViewInit,
  ElementRef,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { AppIcon } from '../../shared/components/icon/icon.component';
import gsap from 'gsap';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [AppIcon],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements AfterViewInit {
  protected readonly portfolio = inject(PortfolioService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly el = inject(ElementRef);

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const container = this.el.nativeElement;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from(container.querySelectorAll('.animate-hero-fade'), {
      y: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      delay: 0.2,
    });

    tl.from(
      container.querySelector('.hero-image-wrapper'),
      {
        scale: 0.92,
        opacity: 0,
        duration: 1.1,
        ease: 'power2.out',
      },
      '-=0.7'
    );

    tl.from(
      container.querySelector('.hero-backdrop-shape'),
      {
        x: 40,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      },
      '-=0.9'
    );
  }

  scrollTo(sectionId: string): void {
    this.portfolio.scrollToSection(sectionId);
  }
}
