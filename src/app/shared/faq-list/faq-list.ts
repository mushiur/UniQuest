import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { Faq } from '../../data/site';
import { Reveal } from '../reveal.directive';

/**
 * Accordion of questions and answers, used on the home page and the service pages.
 * Every answer is in the HTML (closed ones use the `hidden` attribute), so search engines and
 * screen readers can read all of them, while visitors still see one open at a time.
 */
@Component({
  selector: 'app-faq-list',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './faq-list.html',
  styleUrl: './faq-list.scss',
})
export class FaqList {
  readonly items = input.required<Faq[]>();
  /** Prefix for the answer ids, unique per page section. */
  readonly idPrefix = input('faq');

  /** Index of the open item, or -1 when all are closed. */
  protected readonly open = signal(0);

  protected toggle(index: number): void {
    this.open.update((current) => (current === index ? -1 : index));
  }
}
