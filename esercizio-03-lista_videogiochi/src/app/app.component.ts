import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'esercizio-03-lista_videogiochi';

  videogiochi = [
    'The Legend of Zelda: Breath of the Wild',
    'Super Mario Odyssey',
    'Animal Crossing: New Horizons',
    'Hollow Knight',
    'Celeste',
    'Stardew Valley',
  ];
}
