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
  title = 'esercizio-11-modifica-ore-giochi';

  giocoDaModificare: number | null = null;
  orarioDaSalvare: number | null = null;

  videogiochi = [
    { nome: 'God of War', piattaforma: 'PlayStation', oreGiocate: 33 },
    { nome: 'Cuphead', piattaforma: 'Nintendo', oreGiocate: 25 },
    { nome: 'Spider-Man', piattaforma: 'PlayStation', oreGiocate: 34 },
    { nome: 'Zelda', piattaforma: 'Nintendo', oreGiocate: 51 },
    {
      nome: 'Horizon: forbidden west',
      piattaforma: 'PlayStation',
      oreGiocate: 25,
    },
  ];

  modificaOrario(i: number) {
    this.giocoDaModificare = i;
  }

  salvaOrario(i: number) {
    //controllo il valore e che non sia negativo, aggiorno e chiudo la modifica
    if (this.orarioDaSalvare !== null && this.orarioDaSalvare >= 0) {
      this.videogiochi[i].oreGiocate = this.orarioDaSalvare; //inserisco l'input messo in html
    }
    this.giocoDaModificare = null; //così esco dall'if dopo aver salvato e mostro di nuovo le ore
    this.orarioDaSalvare = null;
  }

  annullaModifica() {
    this.giocoDaModificare = null;
    this.orarioDaSalvare = null;
  }
}
