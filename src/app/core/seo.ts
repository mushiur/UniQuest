import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { isApproved } from '../content/content';
import { findContent } from '../content/registry';
import { findService } from '../data/services';
import { PageKind, SITE_NAME, SITE_URL, SOCIAL_IMAGE, structuredData } from './structured-data';

/** What each route puts in `data.seo` (see app.routes.ts). */
export interface RouteSeo {
  kind: PageKind;
  /** Search result and social preview text. Service, country and guide pages use their own `metaDescription`. */
  description?: string;
}

/**
 * Keeps the page's search and social tags in step with the current route: description, canonical link,
 * robots, Open Graph and Twitter cards, and JSON-LD structured data. The page title itself comes from the
 * route's `title`. It runs during prerendering too, so every built page ships with its tags in the HTML.
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  private readonly router = inject(Router);

  init(): void {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.apply());
  }

  private apply(): void {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const seo: RouteSeo = route.data['seo'] ?? { kind: 'not-found' };
    const service = seo.kind === 'service' ? findService(route.data['slug']) : undefined;
    const content = route.data['contentKind'] ? findContent(route.data['contentKind'], route.data['slug']) : undefined;
    const title = route.title ?? SITE_NAME;
    const description = service?.metaDescription ?? content?.content.metaDescription ?? seo.description ?? '';
    const path = this.router.url.split(/[?#]/)[0];
    const url = SITE_URL + (path === '/' ? '/' : path.replace(/\/$/, ''));
    // Drafts (local preview only) and the not-found page must never be indexed.
    const indexable = seo.kind !== 'not-found' && (!content || isApproved(content.content));

    this.setName('description', description);
    this.setName('robots', indexable ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, follow');
    this.setLink('canonical', indexable ? url : null);

    this.setProperty('og:type', seo.kind === 'guide' ? 'article' : 'website');
    this.setProperty('og:site_name', SITE_NAME);
    this.setProperty('og:locale', 'en_US');
    this.setProperty('og:title', title);
    this.setProperty('og:description', description);
    this.setProperty('og:url', url);
    this.setProperty('og:image', SOCIAL_IMAGE.url);
    this.setProperty('og:image:secure_url', SOCIAL_IMAGE.url);
    this.setProperty('og:image:type', 'image/jpeg');
    this.setProperty('og:image:width', String(SOCIAL_IMAGE.width));
    this.setProperty('og:image:height', String(SOCIAL_IMAGE.height));
    this.setProperty('og:image:alt', SOCIAL_IMAGE.alt);

    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', title);
    this.setName('twitter:description', description);
    this.setName('twitter:image', SOCIAL_IMAGE.url);
    this.setName('twitter:image:alt', SOCIAL_IMAGE.alt);

    this.setJsonLd(indexable ? structuredData({ kind: seo.kind, url, title, description, service, content }) : null);
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content });
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content });
  }

  private setLink(rel: string, href: string | null): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!href) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = rel;
      this.doc.head.appendChild(link);
    }
    link.href = href;
  }

  private setJsonLd(data: object | null): void {
    let script = this.doc.getElementById('structured-data');
    if (!data) {
      script?.remove();
      return;
    }
    if (!script) {
      script = this.doc.createElement('script');
      script.id = 'structured-data';
      script.setAttribute('type', 'application/ld+json');
      this.doc.head.appendChild(script);
    }
    // Escape "<" so text in the data can never close the script tag.
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }
}
