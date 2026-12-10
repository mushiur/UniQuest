import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

type Shape =
  | { t: 'p'; d: string }
  | { t: 'c'; cx: string; cy: string; r: string }
  | { t: 'r'; x: string; y: string; w: string; h: string; rx: string };

/** Stroke icons (24 x 24 grid). Add new ones here and use them with <svg uqIcon="name">. */
const ICONS = {
  cap: [{"t": "p", "d": "M22 10 12 5 2 10l10 5 10-5Z"}, {"t": "p", "d": "M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"}],
  plane: [{"t": "p", "d": "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"}],
  users: [{"t": "p", "d": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}, {"t": "c", "cx": "9", "cy": "7", "r": "4"}, {"t": "p", "d": "M22 21v-2a4 4 0 0 0-3-3.87"}, {"t": "p", "d": "M16 3.13a4 4 0 0 1 0 7.75"}],
  calendar: [{"t": "r", "x": "3", "y": "4", "w": "18", "h": "18", "rx": "2"}, {"t": "p", "d": "M16 2v4M8 2v4M3 10h18"}, {"t": "p", "d": "m9 16 2 2 4-4"}],
  phone: [{"t": "p", "d": "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"}],
  chat: [{"t": "p", "d": "M7.9 20A9 9 0 1 0 4 16.1L2 22Z"}],
  mail: [{"t": "r", "x": "2", "y": "4", "w": "20", "h": "16", "rx": "2"}, {"t": "p", "d": "m22 7-10 5L2 7"}],
  pin: [{"t": "p", "d": "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"}, {"t": "c", "cx": "12", "cy": "10", "r": "3"}],
  insta: [{"t": "r", "x": "2", "y": "2", "w": "20", "h": "20", "rx": "5"}, {"t": "c", "cx": "12", "cy": "12", "r": "4"}, {"t": "p", "d": "M17.5 6.5h.01"}],
  msg: [{"t": "p", "d": "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}],
  arrow: [{"t": "p", "d": "M5 12h14M13 6l6 6-6 6"}],
  check: [{"t": "p", "d": "M20 6 9 17l-5-5"}],
  globe: [{"t": "c", "cx": "12", "cy": "12", "r": "10"}, {"t": "p", "d": "M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"}],
  search: [{"t": "c", "cx": "11", "cy": "11", "r": "7"}, {"t": "p", "d": "m21 21-4.3-4.3"}],
  file: [{"t": "p", "d": "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}, {"t": "p", "d": "M14 2v6h6"}, {"t": "p", "d": "M9 13h6M9 17h4"}],
  filecheck: [{"t": "p", "d": "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}, {"t": "p", "d": "M14 2v6h6"}, {"t": "p", "d": "m9 15 2 2 4-4"}],
  list: [{"t": "p", "d": "M9 6h11M9 12h11M9 18h11"}, {"t": "p", "d": "M4 6h.01M4 12h.01M4 18h.01"}],
  shield: [{"t": "p", "d": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"}, {"t": "p", "d": "m9 12 2 2 4-4"}],
  heart: [{"t": "p", "d": "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}],
  wallet: [{"t": "r", "x": "2", "y": "6", "w": "20", "h": "14", "rx": "2"}, {"t": "p", "d": "M2 10h20"}, {"t": "p", "d": "M16 15h.01"}],
  bell: [{"t": "p", "d": "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"}, {"t": "p", "d": "M10.3 21a1.94 1.94 0 0 0 3.4 0"}],
  scan: [{"t": "p", "d": "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"}, {"t": "c", "cx": "12", "cy": "12", "r": "3"}],
  mic: [{"t": "r", "x": "9", "y": "2", "w": "6", "h": "12", "rx": "3"}, {"t": "p", "d": "M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"}],
  clock: [{"t": "c", "cx": "12", "cy": "12", "r": "10"}, {"t": "p", "d": "M12 6v6l4 2"}],
  home: [{"t": "p", "d": "m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}, {"t": "p", "d": "M9 22V12h6v10"}],
  ticket: [{"t": "p", "d": "M2 9a3 3 0 0 0 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 0 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}, {"t": "p", "d": "M13 5v2M13 17v2M13 11v2"}],
  info: [{"t": "c", "cx": "12", "cy": "12", "r": "10"}, {"t": "p", "d": "M12 16v-4M12 8h.01"}],
  user: [{"t": "c", "cx": "12", "cy": "8", "r": "4"}, {"t": "p", "d": "M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"}],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof ICONS;

@Component({
  selector: 'svg[uqIcon]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'icon',
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
    focusable: 'false',
    '[attr.width]': 'size()',
    '[attr.height]': 'size()',
  },
  template: `
    @for (s of shapes(); track $index) {
      @switch (s.t) {
        @case ('p') { <svg:path [attr.d]="$any(s).d" /> }
        @case ('c') { <svg:circle [attr.cx]="$any(s).cx" [attr.cy]="$any(s).cy" [attr.r]="$any(s).r" /> }
        @case ('r') { <svg:rect [attr.x]="$any(s).x" [attr.y]="$any(s).y" [attr.width]="$any(s).w" [attr.height]="$any(s).h" [attr.rx]="$any(s).rx" /> }
      }
    }
  `,
})
export class Icon {
  readonly uqIcon = input.required<IconName>();
  readonly size = input(20);
  protected readonly shapes = computed<Shape[]>(() => ICONS[this.uqIcon()]);
}
