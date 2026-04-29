import { Component, inject, input } from '@angular/core';
import { ProjectItem } from '../../interfaces/project.interface';
import { LucideAngularModule } from 'lucide-angular';
import { ProjectService } from '../../services/project-service';

@Component({
  selector: 'app-project-card',
  imports: [LucideAngularModule],
  templateUrl: './project-card.html',
  styleUrl: './styles-project.css',
})
export class ProjectCard {
  data = input<ProjectItem[]>();

  projectService = inject(ProjectService);

  modalService = (item: ProjectItem) => {
    this.projectService.openModal(item);
    console.log('proyecto seleccionado', item);
  };
}
