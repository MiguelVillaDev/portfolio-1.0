import { Component, signal } from '@angular/core';
import { ProjectItem } from '../../interfaces/project.interface';
import { ProjectCard } from '../project-card/project-card';
import { BriefcaseBusiness } from 'lucide-angular';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './styles-projects.css',
})
export class Projects {
  briefCase = BriefcaseBusiness;

  projects = signal<ProjectItem[]>([
    {
      id: '1',
      icon: this.briefCase,
      title: 'Proyecto 1 -- ',
      image: '',
      description:
        'Projecto elaborado con tecnologies python, django sql, desarrollado para un negocio x',
      gallery: [],
    },
    {
      id: '2',
      icon: this.briefCase,
      title: 'Proyecto 2 -- ',
      image: '',
      description: 'Usos de tecnologias Java y postgres, desarrollado para cliente x',
      gallery: [],
    },
    {
      id: '3',
      icon: this.briefCase,
      title: 'Proyecto 3 --- ',
      image: 'assets/img/Python.png',
      description: 'Desarrollado con tecnologias javascrip y nodeJS, html y css responsivo. ',
      gallery: [],
    },
  ]);
}
