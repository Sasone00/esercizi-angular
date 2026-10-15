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
  title = 'esercizio-12-statistiche-giochi';
  //oreTotali: number| null = null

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

  oreTotali = this.videogiochi.reduce(
    (somma, gioco) => somma + gioco.oreGiocate,
    0, //somma parte da zero
  );

  mediaOre =
    this.videogiochi.length === 0
      ? 0
      : this.oreTotali / this.videogiochi.length;


  giocoPiuGiocato = this.videogiochi.reduce(
    (giocoMassimo, giocoCorrente)=>{
      if(giocoMassimo.oreGiocate<giocoCorrente.oreGiocate){
        return giocoCorrente;
      }

      return giocoMassimo;

    },this.videogiochi[0] //dico che giocoMassimo all'inizio è il primo gioco dell'array

  );

}
