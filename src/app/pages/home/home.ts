import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { About } from '../../components/about/about';
import { Projects } from '../../components/projects/projects';
import { Technologies } from '../../components/technologies/technologies';
import { Contact } from '../../components/contact/contact';
import { Front } from "../../components/front/front";

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, Navbar, About, Projects, Technologies, Contact],
  templateUrl: './home.html',
  styleUrl: './styles-home.css',
})
export default class Home {}
