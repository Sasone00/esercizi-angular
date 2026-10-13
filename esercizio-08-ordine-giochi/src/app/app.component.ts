import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'esercizio-08-ordine-giochi';

  videogiochi = [
    'god of war',
    'uncharted',
    'unravel two',
    'split fiction',
    'a way out',
    'crash',
    'spider-man',
    'assassin creed',
    'cuphead',
  ];

  videogiochi2 = [...this.videogiochi]


  ordineAZ() {
    this.videogiochi.sort((giocoA, giocoB) => giocoA.localeCompare(giocoB));
  }
  ordineZA() {
    this.videogiochi.sort((giocoA, giocoB) => giocoB.localeCompare(giocoA));
  }

  ripristinaPosizioni() {
    this.videogiochi  = [...this.videogiochi2];
  }
}
