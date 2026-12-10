import { Directive, ElementRef, afterNextRender, inject, input, OnDestroy } from '@angular/core';

/**
 * Fades an element up when it scrolls into view.
 * Usage: <div uqReveal> or <div [uqReveal]="120"> for a 120 ms stagger.
 * Elements stay visible when JavaScript is off or the visitor prefers reduced motion.
 */
@Directive({ selector: '[uqReveal]' })
export class Reveal implements OnDestroy {
  readonly uqReveal = input<number | ''>('');

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || !('IntersectionObserver' in window)) return;

      const delay = Number(this.uqReveal()) || 0;
      if (delay) this.el.style.setProperty('--reveal-delay', `${delay}ms`);
      this.el.classList.add('reveal');

      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.el.classList.add('is-visible');
              this.observer?.disconnect();
            }
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
      );
      this.observer.observe(this.el);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
