import { Component } from '@angular/core';
import { LucideAngularModule, UserRound } from 'lucide-angular';

@Component({
  selector: 'app-about',
  imports: [LucideAngularModule],
  templateUrl: './about.html',
  styleUrl: './style-about.css',
})
export class About {
  user = UserRound;
}
