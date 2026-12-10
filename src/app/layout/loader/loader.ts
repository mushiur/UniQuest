import { ChangeDetectionStrategy, Component, afterNextRender, signal } from '@angular/core';

/** Minimum time the loader stays up on first visit, counted from page start. */
const MIN_VISIBLE_MS = 800;
const FADE_MS = 400;

/**
 * Full screen loader shown on the first page load. index.html shows the same markup
 * before Angular starts, so there is no flash between the two.
 */
@Component({
  selector: 'app-loader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './loader.scss',
  template: `
    @if (visible()) {
      <div class="loader" [class.loader--hide]="hiding()" aria-hidden="true">
        <span class="loader__ring-wrap">
          <span class="loader__ring"></span>
          <img class="loader__logo" src="images/uniquest-mark-white.png" alt="" width="44" height="50" />
        </span>
        <span class="loader__name">UniQuest</span>
        <span class="loader__sub">Education Ltd.</span>
      </div>
    }
  `,
})
export class Loader {
  protected readonly visible = signal(true);
  protected readonly hiding = signal(false);

  constructor() {
    afterNextRender(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const finish = () => {
        const wait = reduce ? 0 : Math.max(0, MIN_VISIBLE_MS - performance.now());
        setTimeout(() => {
          this.hiding.set(true);
          setTimeout(() => this.visible.set(false), reduce ? 0 : FADE_MS);
        }, wait);
      };
      if (document.readyState === 'complete') finish();
      else window.addEventListener('load', finish, { once: true });
    });
  }
}
