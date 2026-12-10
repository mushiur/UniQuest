import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ABOUT_POINTS, CONTACT, DESTINATIONS, FAQS, HOME_STEPS, STATS, STORIES } from '../../data/site';
import { SERVICES } from '../../data/services';
import { ConsultationForm } from '../../shared/consultation-form/consultation-form';
import { EnterOffset } from '../../shared/enter-offset';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal.directive';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, Reveal, ConsultationForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
  host: { '[style.--enter-offset]': 'enterOffset' },
})
export class Home {
  protected readonly enterOffset = inject(EnterOffset).take();

  protected readonly contact = CONTACT;
  protected readonly services = SERVICES;
  protected readonly destinations = DESTINATIONS;
  protected readonly aboutPoints = ABOUT_POINTS;
  protected readonly stats = STATS;
  protected readonly steps = HOME_STEPS;
  protected readonly stories = STORIES;
  protected readonly faqs = FAQS;
  protected readonly passChips = ['USA', 'UK', 'Canada', 'Australia'];

  /** Index of the open FAQ item, or -1 when all are closed. */
  protected readonly openFaq = signal(0);

  protected toggleFaq(index: number): void {
    this.openFaq.update((open) => (open === index ? -1 : index));
  }
}
