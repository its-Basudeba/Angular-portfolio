import { Injectable, signal } from '@angular/core';
import {
  PERSONAL_INFO,
  NAV_ITEMS,
  SKILL_CATEGORIES,
  PROJECTS_DATA,
  EDUCATION_DATA,
  CERTIFICATIONS_DATA,
  SOCIAL_PLATFORMS,
} from '../data/portfolio.data';
import {
  PersonalInfo,
  SkillCategory,
  ProjectItem,
  EducationItem,
  CertificationItem,
  SocialPlatformItem,
  NavItem,
} from '../models/portfolio.models';

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  // Reactive Signal-based State
  readonly personalInfo = signal<PersonalInfo>(PERSONAL_INFO);
  readonly navItems = signal<NavItem[]>(NAV_ITEMS);
  readonly skillCategories = signal<SkillCategory[]>(SKILL_CATEGORIES);
  readonly projects = signal<ProjectItem[]>(PROJECTS_DATA);
  readonly education = signal<EducationItem[]>(EDUCATION_DATA);
  readonly certifications = signal<CertificationItem[]>(CERTIFICATIONS_DATA);
  readonly socialPlatforms = signal<SocialPlatformItem[]>(SOCIAL_PLATFORMS);

  // Active section tracking for navigation highlight
  readonly activeSection = signal<string>('hero');

  /**
   * Scroll smoothly to target element
   */
  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      this.activeSection.set(sectionId);
    }
  }

  /**
   * Open or download the verified resume PDF
   */
  openResume(): void {
    window.open(this.personalInfo().resumeUrl, '_blank');
  }
}
