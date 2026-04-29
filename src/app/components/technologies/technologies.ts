import { Component, signal } from '@angular/core';

import { Tecnology } from '../../interfaces/technologies.interface';
import { TechCard } from '../tech-card/tech-card';

@Component({
  selector: 'app-technologies',
  imports: [TechCard],
  templateUrl: './technologies.html',
  styleUrl: './style.technologia.css',
})
export class Technologies {


  technology = signal<Tecnology[]>([
    {
      id: '1',
      title: 'JavaScript',
      image: 'assets/img/javascript1.png',
      description:
        'Usos de esta tecnología para crear paginas reponsivas en fronted y backend con nodeJs',
      level: 'Medio',
    },
    {
      id: '2',
      title: 'NodeJS',
      image: 'assets/img/node.png',
      description:
        'Usos de esta tecnología para crear paginas reponsivas en fronted y backend con nodeJs',
      level: 'Medio',
    },
    {
      id: '3',
      title: 'Python',
      image: 'assets/img/Python.png',
      description:
        'Usos de esta tecnología para crear paginas reponsivas en fronted y backend con nodeJs',
      level: 'Medio',
    },
    {
      id: '4',
      title: 'CSS',
      image: 'assets/img/css.png',
      description:
        'Usos de esta tecnología para crear paginas reponsivas en fronted y backend con nodeJs',
      level: 'Medio',
    },
    {
      id: '5',
      title: 'SQL',
      image: 'assets/img/mysql.png',
      description:
        'Usos de esta tecnología para crear paginas reponsivas en fronted y backend con nodeJs',
      level: 'Medio',
    },
    {
      id: '6',
      title: 'Django',
      image: 'assets/img/django1.png',
      description:
        'Usos de esta tecnología para crear paginas reponsivas en fronted y backend con nodeJs',
      level: 'Medio',
    },
    {
      id: '7',
      title: 'React',
      image: 'assets/img/React.png',
      description:
        'Usos de esta tecnología para crear paginas reponsivas en fronted y backend con nodeJs',
      level: 'Medio',
    },
    {
      id: '8',
      title: 'Angular',
      image: 'assets/img/Angular.png',
      description:
        'Usos de esta tecnología para crear paginas reponsivas en fronted y backend con nodeJs',
      level: 'Medio',
    },
  ]);
}
