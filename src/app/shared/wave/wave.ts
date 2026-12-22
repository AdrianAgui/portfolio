import { Component } from '@angular/core';

/** Slanted edge at the bottom of a section. Takes the text color of its host as fill. */
@Component({
  selector: 'app-wave',
  template: `
    <svg aria-hidden="true" viewBox="0 224 1440 96">
      <path fill="currentColor" d="M0,224L1440,256L1440,320L0,320Z" />
    </svg>
  `,
  styles: `
    :host {
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 100%;
      transform: scaleX(-1);
      color: #fff;
    }

    svg {
      display: block;
    }
  `
})
export class Wave {}
