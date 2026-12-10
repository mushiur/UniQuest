import { Injectable } from '@angular/core';
import { Observable, map, timer } from 'rxjs';

export interface ConsultationRequest {
  name: string;
  phone: string;
  email?: string;
  reach?: string;
  service: string;
  destination: string;
  message?: string;
}

@Injectable({ providedIn: 'root' })
export class ConsultationService {
  /**
   * Sends a consultation request.
   *
   * TODO: connect a real endpoint. For example, with provideHttpClient() in app.config.ts:
   *   return this.http.post<void>('/api/consultations', request);
   * or post to a form service such as Formspree, or to a Google Sheet through Apps Script.
   * Until then this waits briefly so the sending state and spinner can be seen.
   */
  submit(request: ConsultationRequest): Observable<void> {
    console.info('Consultation request (not sent yet, no endpoint configured):', request);
    return timer(1600).pipe(map(() => undefined));
  }
}
