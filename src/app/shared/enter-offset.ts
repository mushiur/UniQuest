import { DOCUMENT, Injectable, inject } from '@angular/core';

/**
 * Delay before a page's entrance animation starts.
 * When the full screen loader is showing (pages rendered in the browser), the first page waits for it to
 * fade. Prerendered pages have no loader, so they animate straight away; later pages always do.
 * The loader is removed before any page is created (see Loader), so the server and the browser agree.
 */
@Injectable({ providedIn: 'root' })
export class EnterOffset {
  private readonly doc = inject(DOCUMENT);
  private first = true;

  take(): string {
    const waitForLoader = this.first && !!this.doc.getElementById('boot-loader');
    this.first = false;
    return waitForLoader ? '0.85s' : '0s';
  }
}
