import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../data/site';
import { SERVICES, ServiceInfo, findService } from '../../data/services';
import { EnterOffset } from '../../shared/enter-offset';
import { FaqList } from '../../shared/faq-list/faq-list';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal.directive';

/** One page per service. The slug comes from the route data (see app.routes.ts). */
@Component({
  selector: 'app-service-page',
  imports: [RouterLink, Icon, Reveal, FaqList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './service.html',
  styleUrl: './service.scss',
  host: { '[style.--enter-offset]': 'enterOffset' },
})
export class ServicePage {
  readonly slug = input.required<string>();

  protected readonly enterOffset = inject(EnterOffset).take();
  protected readonly contact = CONTACT;
  protected readonly service = computed<ServiceInfo>(() => findService(this.slug()) ?? SERVICES[0]);
  protected readonly others = computed(() => SERVICES.filter((s) => s.slug !== this.service().slug));
}
