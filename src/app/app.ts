import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProjectService } from './services/project-service';
import { Modal } from './components/modal/modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Modal],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('portafolio');

  projectService = inject(ProjectService);
}
