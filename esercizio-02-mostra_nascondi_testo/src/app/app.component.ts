import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'esercizio-02-mostra_nascondi_testo';

  testoVisibile= false;

  mostraNascondiTesto(){
    this.testoVisibile = !this.testoVisibile;

  }
  
}
