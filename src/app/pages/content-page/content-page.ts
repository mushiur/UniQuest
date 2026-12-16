import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findContent } from '../../content/registry';
import { formatDate, isApproved } from '../../content/content';
import { CONTACT, flagSrc } from '../../data/site';
import { findService } from '../../data/services';
import { EnterOffset } from '../../shared/enter-offset';
import { FaqList } from '../../shared/faq-list/faq-list';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal.directive';

/** One template for country pages (/study-in/...) and guides (/guides/...). Content lives in src/app/content. */
@Component({
  selector: 'app-content-page',
  imports: [RouterLink, Icon, Reveal, FaqList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-page.html',
  styleUrl: './content-page.scss',
  host: { '[style.--enter-offset]': 'enterOffset' },
})
export class ContentPage {
  /** From route data (see app.routes.ts). */
  readonly contentKind = input.required<'country' | 'guide'>();
  readonly slug = input.required<string>();

  protected readonly enterOffset = inject(EnterOffset).take();
  protected readonly contact = CONTACT;
  protected readonly formatDate = formatDate;
  protected readonly flagSrc = flagSrc;

  protected readonly page = computed(() => findContent(this.contentKind(), this.slug())!);
  protected readonly approved = computed(() => isApproved(this.page().content));
  protected readonly service = computed(() => findService(this.page().content.service));
}
