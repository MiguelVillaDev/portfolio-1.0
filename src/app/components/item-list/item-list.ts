import { Component, input, signal } from '@angular/core';
import { Item } from '../../interfaces/item.interface';

@Component({
  selector: 'app-item-list',
  imports: [],
  templateUrl: './item-list.html',
  styleUrl: './styles-item-li.css',
})
export class ItemList {
  data = input<Item[]>();

  claseCss = input<string>();

  cardCss = input<string>();
}
