import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import{ FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'esercizio-06-modifica-gioco';
  giocoModificato : string = ''
  indiceInModifica: number | null = null;

  videogiochi = ['God of war', 'uncharted', 'the last of us', 'spider-man'];

  modificaGioco(i: number) {
    this.indiceInModifica = i;
    this.giocoModificato = this.videogiochi[i];
  }

  salvaModifica(i: number) {
    if (this.giocoModificato.trim() !== '') {
      this.videogiochi[i] = this.giocoModificato;
      this.indiceInModifica = null;
      
    }

  }

  annullaModifica() {
    this.indiceInModifica = null;
  }
}
