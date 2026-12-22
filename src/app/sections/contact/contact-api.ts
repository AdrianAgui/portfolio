import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, timeout } from 'rxjs';

import { CONTACT_FORM_KEY } from '../../data/profile';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  /** Trap for bots: people never see this field, so it must arrive empty. */
  botcheck: string;
}

const URL = 'https://api.web3forms.com/submit';
const TIMEOUT_MS = 15_000;

/** Sends the contact form through Web3Forms, which forwards it by email. */
@Injectable({ providedIn: 'root' })
export class ContactApi {
  private readonly http = inject(HttpClient);

  send(message: ContactMessage): Observable<void> {
    const body = { ...message, access_key: CONTACT_FORM_KEY, subject: `Portfolio: message from ${message.name}` };
    return this.http.post<{ success: boolean; message?: string }>(URL, body).pipe(
      timeout(TIMEOUT_MS),
      map((response) => {
        if (!response.success) {
          throw new Error(response.message ?? 'The message was rejected');
        }
      })
    );
  }
}
