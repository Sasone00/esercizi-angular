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
  title = 'esercizio-09-schede-giochi';


  gioco = {
    nome: 'god of war',
    piattaforma: 'playstation',
    oreGiocate: 25,
    visible: true
  };
  gioco1 = {
    nome: 'cuphead',
    piattaforma: 'nintendo',
    oreGiocate: 22,
    visible: true
  };
  gioco2 = {
    nome: 'spider-man',
    piattaforma: 'playstation',
    oreGiocate: 34,
    visible: true
  };
  gioco3 = {
    nome: 'ghost of tsushima',
    piattaforma: 'playstation',
    oreGiocate: 23,
    visible: true
  };
  videogiochi = [this.gioco, this.gioco1, this.gioco2, this.gioco3];

  nascondiGioco(i: number) {
    //this.idGioco = i;
    this.videogiochi[i].visible = false;
  }

  mostraGioco(i: number) {
    this.videogiochi[i].visible = true;
  }
}
