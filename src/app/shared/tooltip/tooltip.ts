import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tooltip',
  templateUrl: './tooltip.html',
  styleUrl: './tooltip.scss'
})
export class Tooltip {
  readonly label = input.required<string>();
}
