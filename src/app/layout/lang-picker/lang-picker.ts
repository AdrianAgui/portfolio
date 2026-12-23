import { ChangeDetectorRef, Component, computed, ElementRef, inject, input, output, signal, viewChild, viewChildren } from '@angular/core';
import { faAngleDown, faCheck } from '@fortawesome/free-solid-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

import { DEFAULT_LANGUAGE, Language, LANGUAGE_NAMES, LANGUAGES, LanguageStore } from '../../core/language-store';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-lang-picker',
  imports: [Icon, TranslatePipe],
  templateUrl: './lang-picker.html',
  styleUrl: './lang-picker.scss',
  host: {
    '(keydown)': 'onKeydown($event)',
    '(focusout)': 'onFocusOut($event)',
    '(document:pointerdown)': 'onPointerDown($event)'
  }
})
export class LangPicker {
  private readonly store = inject(LanguageStore);
  private readonly changes = inject(ChangeDetectorRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly trigger = viewChild.required<ElementRef<HTMLElement>>('trigger');
  private readonly options = viewChildren<ElementRef<HTMLElement>>('option');

  /** Opens the list over the button, for the bottom of the screen. */
  readonly above = input(false);
  readonly selected = output();

  protected readonly languages = LANGUAGES;
  protected readonly names = LANGUAGE_NAMES;
  protected readonly faAngleDown = faAngleDown;
  protected readonly faCheck = faCheck;
  protected readonly isOpen = signal(false);
  protected readonly current = computed(() => (this.store.current() ?? DEFAULT_LANGUAGE) as Language);

  protected toggle(): void {
    this.isOpen.update((isOpen) => !isOpen);
    // Right away, so a quick Tab already finds the options.
    this.changes.detectChanges();
  }

  protected select(language: Language): void {
    this.store.select(language);
    this.close();
    this.selected.emit();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.isOpen()) {
      // Closes only the list, and leaves the mobile menu around it open.
      event.stopPropagation();
      this.close();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.moveFocus(event.key === 'ArrowDown' ? 1 : -1);
    }
  }

  protected onFocusOut({ relatedTarget }: FocusEvent): void {
    // Without a new target the focus left the window, or Safari is handling a click.
    if (relatedTarget && !this.host.contains(relatedTarget as Node)) {
      this.isOpen.set(false);
    }
  }

  protected onPointerDown({ target }: Event): void {
    if (!this.host.contains(target as Node)) {
      this.isOpen.set(false);
    }
  }

  private close(): void {
    this.isOpen.set(false);
    this.trigger().nativeElement.focus();
  }

  private moveFocus(step: 1 | -1): void {
    if (!this.isOpen()) {
      this.toggle();
    }
    const options = this.options().map((option) => option.nativeElement);
    const index = options.findIndex((option) => option === option.ownerDocument.activeElement);
    const next = index < 0 && step < 0 ? options.length - 1 : (index + step + options.length) % options.length;
    options[next].focus();
  }
}
