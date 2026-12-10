import { ChangeDetectionStrategy, Component, DestroyRef, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConsultationService } from '../../core/consultation.service';
import { DESTINATION_OPTIONS } from '../../data/site';
import { SERVICES } from '../../data/services';
import { Icon } from '../icon';

type SendState = 'idle' | 'sending' | 'sent' | 'error';

let nextId = 0;

@Component({
  selector: 'app-consultation-form',
  imports: [ReactiveFormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './consultation-form.html',
  styleUrl: './consultation-form.scss',
})
export class ConsultationForm {
  /** 'compact' is the homepage card; 'full' adds email and contact preference. */
  readonly variant = input<'compact' | 'full'>('compact');
  readonly buttonLabel = input('Request a call back');

  private readonly api = inject(ConsultationService);
  private readonly destroyRef = inject(DestroyRef);
  private resetTimer?: ReturnType<typeof setTimeout>;

  protected readonly id = `cf${nextId++}`;
  protected readonly services = SERVICES.map((s) => s.name);
  protected readonly destinations = ['Not sure yet', ...DESTINATION_OPTIONS];
  protected readonly reachOptions = ['Phone call', 'WhatsApp', 'Email'];
  protected readonly state = signal<SendState>('idle');

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.pattern(/^[+0-9\s-]{8,}$/)]],
    email: ['', [Validators.email]],
    reach: ['Phone call'],
    service: [this.services[0]],
    destination: ['Not sure yet'],
    message: [''],
  });

  constructor() {
    this.destroyRef.onDestroy(() => clearTimeout(this.resetTimer));
  }

  protected showError(control: 'name' | 'phone' | 'email'): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    if (this.state() === 'sending') return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.state.set('sending');
    const value = this.form.getRawValue();
    const full = this.variant() === 'full';
    this.api
      .submit({
        name: value.name,
        phone: value.phone,
        email: full ? value.email : undefined,
        reach: full ? value.reach : undefined,
        service: value.service,
        destination: value.destination,
        message: value.message,
      })
      .subscribe({
        next: () => {
          this.state.set('sent');
          this.form.reset();
          this.resetTimer = setTimeout(() => this.state.set('idle'), 4000);
        },
        error: () => this.state.set('error'),
      });
  }
}
