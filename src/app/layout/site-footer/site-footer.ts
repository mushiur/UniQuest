import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { countryPath } from '../../content/registry';
import { CONTACT, DESTINATIONS, SHOW, STORIES } from '../../data/site';
import { SERVICES } from '../../data/services';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly contact = CONTACT;
  protected readonly show = { stories: SHOW.stories && STORIES.length > 0 };
  protected readonly services = SERVICES;
  protected readonly year = new Date().getFullYear();
  protected readonly destinations = ['US', 'UK', 'CA', 'AU'].map((code) => DESTINATIONS.find((d) => d.code === code)!);
  protected readonly countryPath = countryPath;
}
