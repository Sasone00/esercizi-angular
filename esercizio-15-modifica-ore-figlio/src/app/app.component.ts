import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SchedaGiocoComponent } from './scheda-gioco/scheda-gioco.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SchedaGiocoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'esercizio-15-modifica-ore-figlio';


  videogiochi = [
    { nome: 'God of War', piattaforma: 'PlayStation', oreGiocate: 33 },
    { nome: 'Cuphead', piattaforma: 'Nintendo', oreGiocate: 25 },
    { nome: 'Spider-Man', piattaforma: 'PlayStation', oreGiocate: 34 },
    { nome: 'Zelda', piattaforma: 'Nintendo', oreGiocate: 51 },
  ];

  rimuoviGioco(i: number){
    this.videogiochi.splice(i,1);
  }

  aggiungiOra(i: number){
    this.videogiochi[i].oreGiocate += 1; 
  }

}
