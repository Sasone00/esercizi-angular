import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-scheda-gioco',
  standalone: true,
  imports: [],
  templateUrl: './scheda-gioco.component.html',
  styleUrl: './scheda-gioco.component.css',
})
export class SchedaGiocoComponent {
  @Input() nome = '';
  @Input() piattaforma = '';
  @Input() oreGiocate = 0;
}
