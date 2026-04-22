import { Component, signal } from '@angular/core';
import { Item } from '../../interfaces/item.interface';
import { ItemList } from '../item-list/item-list';

@Component({
  selector: 'app-projects',
  imports: [ItemList],
  templateUrl: './projects.html',
})
export class Projects {
  componente: string = 'project';
  card: string = 'pro-card'

  projects = signal<Item[]>([
    {
      id: '1',
      title: 'Proyecto 1 -- ',
      image: '',
      description:
        'Projecto elaborado con tecnologies python, django sql, desarrollado para un negocio x',
      level: '',
    },
    {
      id: '2',
      title: 'Proyecto 2 -- ',
      image: '',
      description: 'Usos de tecnologias Java y postgres, desarrollado para cliente x',
      level: '',
    },
    {
      id: '3',
      title: 'Proyecto 3 --- ',
      image: 'assets/img/Python.png',
      description: 'Desarrollado con tecnologias javascrip y nodeJS, html y css responsivo. ',
      level: '',
    },
  ]);
}
