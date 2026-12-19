import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../core/services/portfolio.service';
import { AppIcon } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, AppIcon],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  protected readonly portfolio = inject(PortfolioService);

  formData = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  readonly isSubmitting = signal(false);
  readonly isSubmitted = signal(false);
  readonly copiedEmail = signal(false);

  copyEmail(): void {
    navigator.clipboard.writeText(this.portfolio.personalInfo().email);
    this.copiedEmail.set(true);
    setTimeout(() => this.copiedEmail.set(false), 2500);
  }

  onSubmit(): void {
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      return;
    }

    this.isSubmitting.set(true);

    // Simulate submission delay and open mail client fallback
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.isSubmitted.set(true);

      const mailtoLink = `mailto:${this.portfolio.personalInfo().email}?subject=${encodeURIComponent(
        this.formData.subject || 'Portfolio Inquiry from ' + this.formData.name
      )}&body=${encodeURIComponent(
        `Name: ${this.formData.name}\nEmail: ${this.formData.email}\n\nMessage:\n${this.formData.message}`
      )}`;
      window.location.href = mailtoLink;
    }, 700);
  }

  resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: '',
    };
    this.isSubmitted.set(false);
  }
}
