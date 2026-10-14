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
  title = 'esercizio-10-filtra-giochi';

  videogiochi = [
    { nome: 'God of War', piattaforma: 'PlayStation' },
    { nome: 'Cuphead', piattaforma: 'Nintendo' },
    { nome: 'Spider-Man', piattaforma: 'PlayStation' },
    { nome: 'Zelda', piattaforma: 'Nintendo' },
    { nome: 'Horizon: forbidden west', piattaforma: 'PlayStation' },
  ];

  //inizializzo così appena aperto apparirà tutto l'array
  videogiochiDaVisualizzare: { nome: string; piattaforma: string }[] = this.videogiochi;

  mostraTutti() {
    this.videogiochiDaVisualizzare = this.videogiochi;
  }

  mostraPs() {
    //filtro playstation
    this.videogiochiDaVisualizzare = this.videogiochi.filter(
      (gioco) => gioco.piattaforma === 'PlayStation',
    );
  }

  mostraNintendo() {
    //filtro nintendo
    this.videogiochiDaVisualizzare = this.videogiochi.filter(
      (gioco) => gioco.piattaforma === 'Nintendo',
    );
  }

  mostraNessuno() {
    this.videogiochiDaVisualizzare = [];
  }
}
