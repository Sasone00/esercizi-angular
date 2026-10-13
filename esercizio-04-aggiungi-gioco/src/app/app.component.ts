import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import{ FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'esercizio-04-aggiungi-gioco';

  videogiochi = ['elden ring', 'god of war', 'the last of us', 'horizon forbidden west', 
    'call of duty', 'fifa 24', 'gta v', 
    'assassin\'s creed valhalla', 'cyberpunk 2077', 'the witcher 3'];
    
  newVideogioco: string = '';

  aggiungiVideogioco() {
    if (this.newVideogioco.trim() !== '') {
      this.videogiochi.push(this.newVideogioco);
      this.newVideogioco = '';
    }}
}
