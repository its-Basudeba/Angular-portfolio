import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  template: `
    <div class="section-header-block" [class.text-center]="align() === 'center'">
      @if (overline()) {
        <span class="overline-16">{{ overline() }}</span>
      }
      <h2 class="heading-55">{{ heading() }}</h2>
      @if (description()) {
        <p class="paragraph-18 header-desc">{{ description() }}</p>
      }
    </div>
  `,
  styles: [
    `
      .section-header-block {
        margin-bottom: 3.5rem;
        max-width: 820px;

        &.text-center {
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }

        .heading-55 {
          margin-bottom: 1rem;
        }

        .header-desc {
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          margin-bottom: 2.5rem;
        }
      }
    `,
  ],
})
export class SectionHeaderComponent {
  readonly overline = input<string>('');
  readonly heading = input.required<string>();
  readonly description = input<string>('');
  readonly align = input<'left' | 'center'>('left');
}
