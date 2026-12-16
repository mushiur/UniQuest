import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  PLATFORM_ID,
  afterNextRender,
  inject,
} from '@angular/core';
import { isPlatformServer } from '@angular/common';

const FADE_MS = 400;

/**
 * Controls the full screen loader from index.html (#boot-loader).
 *
 * - Prerendered pages: the loader is removed while the page is rendered at build time, so visitors see the
 *   finished page immediately instead of a cover screen (better Largest Contentful Paint).
 * - Pages the browser renders itself (the 404 fallback): the loader covers the empty page while Angular
 *   starts, then fades out as soon as the page has loaded.
 */
@Component({
  selector: 'app-loader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class Loader {
  constructor() {
    if (isPlatformServer(inject(PLATFORM_ID))) {
      inject(DOCUMENT).getElementById('boot-loader')?.remove();
      return;
    }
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
