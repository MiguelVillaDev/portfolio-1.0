import { Component, signal } from '@angular/core';
import { LucideAngularModule, Send, MapPinHouse, Mail } from 'lucide-angular';
import { FormsModule } from '@angular/forms';
import { Form } from '../../interfaces/form.interface';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  imports: [LucideAngularModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './styles-contact.css',
})
export class Contact {
  sendIcon = Send;
  pinHouse = MapPinHouse;
  mail = Mail;

  formSended = signal<boolean>(false);

  dataForm: Form = {
    name: '',
    mail: '',
    comments: '',
  };

  onSubmit = () => {
    /* emailjs.send(
      'service_j4mko6u',
      'template_s5ttvqm',
      {
        name: this.dataForm.name,
        mail: this.dataForm.mail,
        comments: this.dataForm.comments,
      },
      'rWSMqH7aknSYJuCej',
    ); */
    console.log(this.dataForm);

    this.dataForm = {
      name: '',
      mail: '',
      comments: '',
    };

    this.formSended.set(true);
  };

  activeForm = () => {
    this.formSended.set(false);
  };
}
