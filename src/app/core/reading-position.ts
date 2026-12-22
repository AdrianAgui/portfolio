const TEXTS = 'h2, h3, h4, p, li, .field';

/** Runs a change that alters the height of the page, and leaves what the visitor was reading where it was. */
export function keepReadingPosition(document: Document, change: () => void): void {
  const window = document.defaultView;
  const anchor = findAnchor(document);
  const before = anchor?.getBoundingClientRect().top ?? 0;
  change();

  if (window && anchor) {
    window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: 'instant' });
  }
}

/** The section that starts on the screen or, in the middle of one, its first text below the header. */
function findAnchor(document: Document): Element | undefined {
  const top = document.querySelector('app-header')?.getBoundingClientRect().bottom ?? 0;
  const middle = (document.documentElement.clientHeight + top) / 2;
  const sections = [...document.querySelectorAll('section')];
  const section = sections.find((item) => item.getBoundingClientRect().bottom > middle);
  if (!section || section.getBoundingClientRect().top >= top - 1) {
    return section;
  }

  const texts = [...section.querySelectorAll(TEXTS)].filter((text) => !isSticky(text));
  return texts.find((text) => text.getBoundingClientRect().top >= top) ?? section;
}

/** What is stuck to the screen says nothing about how far the page has moved. */
function isSticky(element: Element): boolean {
  for (let parent: Element | null = element; parent && parent.tagName !== 'SECTION'; parent = parent.parentElement) {
    if (getComputedStyle(parent).position === 'sticky') {
      return true;
    }
  }
  return false;
}
