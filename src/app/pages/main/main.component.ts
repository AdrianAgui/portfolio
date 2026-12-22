import { Component, HostListener, ChangeDetectionStrategy } from '@angular/core';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class MainComponent {
  showScroller = false;

  faArrowUp = faArrowUp;

  @HostListener('window:scroll')
  onScroll() {
    this.showScroller = window.pageYOffset !== 0;
  }
}
