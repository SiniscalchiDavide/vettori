import { Component } from '@angular/core';
import { Input } from '@angular/core';

@Component({
  selector: 'app-macchina',
  imports: [],
  standalone: true,
  templateUrl: './macchina.html',
  styleUrl: './macchina.css',
})
export class Macchina {
  @Input() nome: string = ''; 

  pezzi: string[] = ['Bulloni', 'Viti', 'Filtro olio', 'Cingoli/Gomme', 'Pistoni in ferro'];
}