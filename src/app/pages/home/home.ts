import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ABOUT_POINTS, CONTACT, DESTINATIONS, FAQS, flagSrc, HOME_STEPS, SHOW, STATS, STORIES } from '../../data/site';
import { SERVICES } from '../../data/services';
import { countryPath } from '../../content/registry';
import { ConsultationForm } from '../../shared/consultation-form/consultation-form';
import { EnterOffset } from '../../shared/enter-offset';
import { FaqList } from '../../shared/faq-list/faq-list';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal.directive';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, Reveal, ConsultationForm, FaqList],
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
  protected readonly flagSrc = flagSrc;
  protected readonly countryPath = countryPath;
  protected storyFlag(country: string): string {
    const code = DESTINATIONS.find((d) => d.name === country)?.code;
    return code ? flagSrc(code) : '';
  }
  protected readonly aboutPoints = ABOUT_POINTS;
  protected readonly stats = STATS;
  protected readonly steps = HOME_STEPS;
  protected readonly stories = STORIES;
  protected readonly faqs = FAQS;
  protected readonly show = SHOW;
  /** Each section needs its switch on and real entries. */
  protected readonly showStats = SHOW.stats && STATS.length > 0;
  protected readonly showStories = SHOW.stories && STORIES.length > 0;
  protected readonly passChips = ['USA', 'UK', 'Canada', 'Australia'];

  /** Stories gallery: unbounded step count; activeIndex wraps it to a story. */
  protected readonly turn = signal(0);
  protected readonly activeIndex = computed(() => {
    const n = this.stories.length;
    return ((this.turn() % n) + n) % n;
  });
  protected readonly paused = signal(false);
  private dragX: number | null = null;
  private dragged = false;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.showStories || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const timer = setInterval(() => {
        if (!this.paused() && !document.hidden) this.step(1);
      }, 4500);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  /** Signed distance of a story from the active one, wrapped so neighbours sit on both sides. */
  protected offset(index: number): number {
    const n = this.stories.length;
    const half = Math.floor(n / 2);
    return ((index - this.activeIndex() + n + half) % n) - half;
  }

  protected step(delta: number): void {
    this.turn.update((t) => t + delta);
  }

  protected goTo(index: number): void {
    if (this.dragged) return;
    const n = this.stories.length;
    let delta = (index - this.activeIndex() + n) % n;
    if (delta > n / 2) delta -= n;
    this.step(delta);
  }

  protected dragStart(event: PointerEvent): void {
    this.dragX = event.clientX;
    this.dragged = false;
  }

  protected dragEnd(event: PointerEvent): void {
    if (this.dragX === null) return;
    const dx = event.clientX - this.dragX;
    this.dragX = null;
    if (Math.abs(dx) > 40) {
      this.dragged = true;
      this.step(dx < 0 ? 1 : -1);
      setTimeout(() => (this.dragged = false));
    }
  }
}
