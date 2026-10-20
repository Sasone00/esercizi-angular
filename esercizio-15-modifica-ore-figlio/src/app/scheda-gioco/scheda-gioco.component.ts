import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-scheda-gioco',
  standalone: true,
  imports: [],
  templateUrl: './scheda-gioco.component.html',
  styleUrl: './scheda-gioco.component.css'
})
export class SchedaGiocoComponent {
  @Input() nome = '';
  @Input() piattaforma = '';
  @Input() oreGiocate = 0;
  @Input() indice = 0;
  @Output() rimuovi = new EventEmitter<number>()
  @Output() aggiungi = new EventEmitter<number>()


  rimuoviGioco(){
    this.rimuovi.emit(this.indice);
  }

  aggiungiOra(){
    this.aggiungi.emit(this.indice);
  }
}
