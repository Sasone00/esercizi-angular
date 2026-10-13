import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'esercizio-07-ricerca-giochi';

  videogiochi = [
    'god of war',
    'hollow night',
    'uncharted',
    'assassin creed',
    'the last of us',
    'spider-man',
    'far cry',
    'immortals fenyx rising',
    'crash',
  ];

  ricercaGioco: string = '';

  get giochiFiltrati(): string[] {
    return this.videogiochi.filter((gioco) =>
      gioco.toLowerCase().includes(this.ricercaGioco.toLowerCase()),
    );
  }
}
