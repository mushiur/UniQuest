import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES } from '../../data/services';
import { EnterOffset } from '../../shared/enter-offset';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.--enter-offset]': 'enterOffset' },
  template: `
    <section class="hero rings" aria-labelledby="page-title">
      <div class="container hero__inner">
        <div class="hero__copy">
          <span class="pill enter" style="--d: 0.05s">
            <span class="pill__icon"><svg uqIcon="info" [size]="13"></svg></span>
            Error 404
          </span>
          <h1 id="page-title" class="hero__title enter" style="--d: 0.15s">This page could not be found</h1>
          <p class="hero__lead enter" style="--d: 0.25s">
            The link may be old or mistyped. Try one of our services below, or go back to the home page.
          </p>
          <div class="btn-row enter" style="--d: 0.35s">
            <a class="btn btn--sky" routerLink="/">Go to the home page<svg uqIcon="arrow" [size]="18"></svg></a>
            @for (s of services; track s.slug) {
              <a class="btn btn--outline" [routerLink]="['/services', s.slug]">{{ s.name }}</a>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class NotFoundPage {
  protected readonly enterOffset = inject(EnterOffset).take();
  protected readonly services = SERVICES;
}
