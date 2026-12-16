import { ChangeDetectionStrategy, Component, afterNextRender } from '@angular/core';

const FADE_MS = 400;

/**
 * Hides the full screen loader from index.html as soon as the page has loaded. That loader is
 * the only one: it lives outside <app-root>, so its spinner keeps turning without a restart
 * while Angular boots, and this component just fades it out and removes it.
 */
@Component({
  selector: 'app-loader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class Loader {
  constructor() {
    afterNextRender(() => {
      const el = document.getElementById('boot-loader');
      if (!el) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const finish = () => {
        el.classList.add('boot-loader--hide');
        setTimeout(() => el.remove(), reduce ? 0 : FADE_MS);
      };
      if (document.readyState === 'complete') finish();
      else window.addEventListener('load', finish, { once: true });
    });
  }
}
