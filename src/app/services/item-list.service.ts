import { Injectable } from '@angular/core';
import { Item } from '../interfaces/item.interface';

@Injectable({
  providedIn: 'root',
})
export class ItemListService {
  listItem(list: Item) {}

  constructor() {}
}
