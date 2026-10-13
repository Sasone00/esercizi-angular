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
  title = 'esercizio-05-rimuovi-gioco';

  videogiochi = [
    'The Legend of Zelda: Breath of the Wild',
    'God of War',
    'Red Dead Redemption 2',
    'The Witcher 3: Wild Hunt',
    'Super Mario Odyssey',
  ];

  eliminaGioco(i: number) {
    this.videogiochi.splice(i, 1);
  }
}
