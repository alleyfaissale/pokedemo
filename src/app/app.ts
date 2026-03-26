import { Component, signal } from '@angular/core';
import { MyInput } from './my-input/my-input';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('pokedemo');
}
