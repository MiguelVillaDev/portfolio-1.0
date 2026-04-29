import { Component, input, signal } from '@angular/core';
import { Item } from '../../interfaces/item.interface';

@Component({
  selector: 'app-tech-card',
  imports: [],
  templateUrl: './tech-card.html',
  styleUrl: './styles-tech.css',
})
export class TechCard {
  data = input<Item[]>();


}
