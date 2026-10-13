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
  title = 'esercizio-01-contatore';

  contatore = 0;

  onIncrement(){
    this.contatore++

  }

  onDecrement(){
    if(this.contatore > 0){
    this.contatore--;
    }else{
      this.contatore = 0;
    }
  }
}
