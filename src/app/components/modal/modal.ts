import { Component, inject } from '@angular/core';
import { ProjectService } from '../../services/project-service';
import { ProjectItem } from '../../interfaces/project.interface';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './style-modal.css',
})
export class Modal {
  projectService = inject(ProjectService);

  data = this.projectService.selectedProject;

  cerrarModal = () => {
    this.projectService.closeModal();
  };
}
