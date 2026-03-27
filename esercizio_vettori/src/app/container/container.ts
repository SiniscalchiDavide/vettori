import { Component } from '@angular/core';
import { Macchina } from '../macchina/macchina';
@Component({
  selector: 'app-container',
  imports: [Macchina],
  standalone: true,
  templateUrl: './container.html',
  styleUrl: './container.css',
})
export class Container {
  macchine: string[]; 
  constructor() {
    this.macchine = [
      'Escavatore', 'Bulldozer', 'Terna', 'Pala caricatrice', 
      'Gru a torre', 'Dumper', 'Autobetoniera', 'Rullo compressore', 
      'Finitrice', 'Sollevatore telescopico'
    ];
  }
}