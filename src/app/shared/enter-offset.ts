import { Injectable } from '@angular/core';

/**
 * The first page a visitor opens waits for the loader to fade before its entrance
 * animation plays. Pages opened later animate straight away.
 */
@Injectable({ providedIn: 'root' })
export class EnterOffset {
  private first = true;

  take(): string {
    const offset = this.first ? '0.85s' : '0s';
    this.first = false;
    return offset;
  }
}
