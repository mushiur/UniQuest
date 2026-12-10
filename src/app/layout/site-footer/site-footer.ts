import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../data/site';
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
  protected readonly services = SERVICES;
  protected readonly year = new Date().getFullYear();
  protected readonly destinations = ['USA', 'United Kingdom', 'Canada', 'Australia'];
}
