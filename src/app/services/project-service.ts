import { Injectable, signal } from '@angular/core';
import { ProjectItem } from '../interfaces/project.interface';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  selectedProject = signal<ProjectItem | null>(null);

  openModal = (project: ProjectItem) => {
    this.selectedProject.set(project);
    document.body.style.overflow = 'hidden';
  };

  closeModal = () => {
    this.selectedProject.set(null);
    document.body.style.overflow = '';
  };
}
