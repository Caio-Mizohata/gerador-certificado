import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-secondary-button',
  imports: [],
  templateUrl: './secondary-button.html',
  styleUrl: './secondary-button.css',
})
export class SecondaryButton {
  @Input() routerLink: string = '';
  @Input() disabled = false;
  @Input() textoBotao: string = '';
  @Input() phClass: string = '';
}
