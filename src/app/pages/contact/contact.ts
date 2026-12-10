import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT } from '../../data/site';
import { ConsultationForm } from '../../shared/consultation-form/consultation-form';
import { EnterOffset } from '../../shared/enter-offset';
import { Icon, IconName } from '../../shared/icon';
import { Reveal } from '../../shared/reveal.directive';

interface Channel {
  icon: IconName;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

@Component({
  selector: 'app-contact-page',
  imports: [RouterLink, Icon, Reveal, ConsultationForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  host: { '[style.--enter-offset]': 'enterOffset' },
})
export class ContactPage {
  protected readonly enterOffset = inject(EnterOffset).take();
  protected readonly contact = CONTACT;

  protected readonly channels: Channel[] = [
    { icon: 'phone', label: 'Call us', value: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: 'chat', label: 'WhatsApp', value: CONTACT.whatsapp, href: CONTACT.whatsappHref, external: true },
    { icon: 'mail', label: 'Email', value: CONTACT.email, href: CONTACT.emailHref },
    { icon: 'insta', label: 'Instagram', value: CONTACT.instagram, href: CONTACT.instagramHref, external: true },
    { icon: 'msg', label: 'Messenger', value: CONTACT.messenger, href: CONTACT.messengerHref, external: true },
  ];
}
