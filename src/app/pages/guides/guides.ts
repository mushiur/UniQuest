import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatDate, isApproved } from '../../content/content';
import { visibleGuides } from '../../content/registry';
import { EnterOffset } from '../../shared/enter-offset';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal.directive';

/** /guides: lists the guides in this build. The route exists only when at least one guide is visible. */
@Component({
  selector: 'app-guides-page',
  imports: [RouterLink, Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.--enter-offset]': 'enterOffset' },
  template: `
    <section class="hero rings" aria-labelledby="page-title">
      <div class="container hero__inner">
        <div class="hero__copy">
          <nav class="breadcrumb enter" style="--d: 0.05s" aria-label="Breadcrumb">
            <a routerLink="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Guides</span>
          </nav>
          <h1 id="page-title" class="hero__title enter" style="--d: 0.15s">Study abroad guides for students in Bangladesh</h1>
          <p class="hero__lead enter" style="--d: 0.25s">
            Step-by-step guides on admissions, student visas, English tests, costs and embassy appointments, checked
            against official sources.
          </p>
        </div>
      </div>
    </section>
    <section class="section" aria-label="All guides">
      <div class="container">
        <div class="grid" style="--min: 300px">
          @for (g of guides; track g.slug; let i = $index) {
            <a class="card guide" [routerLink]="['/guides', g.slug]" [uqReveal]="(i % 3) * 80">
              <span class="eyebrow">{{ g.category }}@if (!approved(g)) { · draft }</span>
              <span class="card__title">{{ g.h1 }}</span>
              <span class="text card__text">{{ g.lead }}</span>
              <span class="guide__date">Updated {{ formatDate(g.updated) }}</span>
              <span class="text-link">Read the guide<svg uqIcon="arrow" [size]="16"></svg></span>
            </a>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .guide {
      display: flex;
      flex-direction: column;
      gap: 10px;
      text-decoration: none;
    }
    .guide__date {
      font-size: 14px;
      color: var(--muted);
    }
  `,
})
export class GuidesPage {
  protected readonly enterOffset = inject(EnterOffset).take();
  protected readonly guides = visibleGuides();
  protected readonly formatDate = formatDate;
  protected readonly approved = isApproved;
}
