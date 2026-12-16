import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';
import { Seo } from './core/seo';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Route data (the service slug) is passed straight into component inputs.
      withComponentInputBinding(),
      // Cross-fade between pages in browsers that support the View Transitions API.
      withViewTransitions(),
      // New pages open at the top; links like /#contact scroll to the section.
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
    ),
    // Pages are prerendered to HTML at build time; the browser reuses that HTML instead of redrawing it.
    provideClientHydration(withEventReplay()),
    // Search and social tags for every route (description, canonical, Open Graph, structured data).
    provideAppInitializer(() => inject(Seo).init()),
  ],
};
