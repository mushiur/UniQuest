import { isDevMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { inject as injectAnalytics } from '@vercel/analytics';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

// Vercel Web Analytics: counts visitors and page views, including page changes inside the app.
// Browser only (this file is not used when pages are prerendered). The script is served by Vercel
// at /_vercel/insights/script.js once Web Analytics is enabled for the project.
injectAnalytics({ mode: isDevMode() ? 'development' : 'production' });
