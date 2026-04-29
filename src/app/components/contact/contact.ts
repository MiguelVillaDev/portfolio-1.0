import { Component } from '@angular/core';
import { LucideAngularModule, Send, MapPinHouse, Mail } from 'lucide-angular';

@Component({
  selector: 'app-contact',
  imports: [LucideAngularModule],
  templateUrl: './contact.html',
  styleUrl: './styles-contact.css',
})
export class Contact {
  sendIcon = Send;
  pinHouse = MapPinHouse;
  mail = Mail;
}
