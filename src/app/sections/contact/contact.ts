import { afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { faCircleExclamation, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

import { EMAIL, SOCIAL_LINKS } from '../../data/profile';
import { Icon } from '../../shared/icon/icon';
import { SectionHeading } from '../../shared/section-heading/section-heading';
import { ContactApi, ContactMessage } from './contact-api';

const FIELDS = ['name', 'email', 'message'] as const;
type Field = (typeof FIELDS)[number];
type FieldElement = HTMLInputElement | HTMLTextAreaElement;
/** Key under `contact.errors` of the field in the translation files. */
type FieldError = 'required' | 'invalid';

@Component({
  selector: 'app-contact',
  imports: [Icon, SectionHeading, TranslatePipe],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  private readonly api = inject(ContactApi);
  private readonly injector = inject(Injector);
  private readonly form = viewChild<ElementRef<HTMLFormElement>>('form');

  protected readonly email = EMAIL;
  protected readonly links = SOCIAL_LINKS;
  protected readonly faPaperPlane = faPaperPlane;
  protected readonly faCircleExclamation = faCircleExclamation;
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');
  protected readonly errors = signal<Partial<Record<Field, FieldError>>>({});

  protected send(event: SubmitEvent): void {
    event.preventDefault();
    if (this.status() === 'sending' || !this.validate()) {
      return;
    }

    const form = event.target as HTMLFormElement;
    const message = Object.fromEntries(new FormData(form)) as unknown as ContactMessage;
    this.status.set('sending');
    this.api.send(message).subscribe({
      next: () => this.status.set('sent'),
      error: (error) => {
        console.error('Contact form:', error);
        // The form keeps what was written, so nothing is lost.
        this.status.set('error');
      }
    });
  }

  /** Leaving a field empty is fine until the form is sent, a wrong email is worth telling right away. */
  protected onBlur({ target }: Event): void {
    if ((target as FieldElement).value.trim()) {
      this.check(target as FieldElement);
    }
  }

  /** While typing, errors only go away. */
  protected onInput({ target }: Event): void {
    const element = target as FieldElement;
    if (this.errors()[element.name as Field] && !findError(element)) {
      this.check(element);
    }
  }

  protected writeAnother(): void {
    this.status.set('idle');
  }

  /** Checks the whole form, and takes the visitor to the first field that needs a change. */
  private validate(): boolean {
    const elements = FIELDS.map((field) => this.form()?.nativeElement.elements.namedItem(field) as FieldElement);
    elements.forEach((element) => this.check(element));

    const wrong = elements.find(findError);
    if (wrong) {
      // Once the message is in the page, so screen readers read it along with the field.
      afterNextRender(() => wrong.focus(), { injector: this.injector });
    }
    return !wrong;
  }

  private check(element: FieldElement): void {
    this.errors.update((errors) => ({ ...errors, [element.name]: findError(element) }));
  }
}

function findError(element: FieldElement): FieldError | undefined {
  if (!element.value.trim()) {
    return 'required';
  }
  return element.validity.valid ? undefined : 'invalid';
}
