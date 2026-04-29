import { Component } from '@angular/core';

@Component({
  selector: 'app-option-nav',
  imports: [],
  templateUrl: './option-nav.html',
  styleUrl: './styles-op-nav.css',
})
export class OptionNav {
  menuOptions = [
    {
      label: 'Inicio',
      anchor: 'front'
    },
    {
      label: 'Proyectos',
      anchor: 'projects',
    },
    {
      label: 'Tecnologías',
      anchor: 'technology',
    },
    {
      label: 'Sobre Mi',
      anchor: 'aboutMe',
    },
    {
      label: 'Contacto',
      anchor: 'contactMe',
    },
  ];

  scrollTo = (event: Event, anchor: string) => {
    event.preventDefault();
    const id = document.getElementById(anchor);

    if (id) {
      const posicion = id.getBoundingClientRect().top + window.scrollY - 50;
      window.scrollTo({ top: posicion, behavior: 'smooth' });
      history.pushState(null, '', `#${anchor}`);
    }
  };
}
