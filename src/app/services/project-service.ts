import { Injectable, signal } from '@angular/core';
import { ProjectItem } from '../interfaces/project.interface';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  selectedProject = signal<ProjectItem | null>(null);

  openModal = (project: ProjectItem) => {
    this.selectedProject.set(project);

    //solo para manejar el scroll y salto lateral
    /* document.body.style.overflow = 'hidden'; */

    const scrollWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollWidth}px`;
  };

  closeModal = () => {
    this.selectedProject.set(null);

    //solo para manejar el scroll y salto lateral
    /* document.body.style.overflow = ''; */

    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  };
}
