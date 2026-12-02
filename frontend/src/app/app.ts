import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { GiocatoreService } from './services/giocatore-service';
import { ListaGiocatori } from './pages/lista-giocatori/lista-giocatori';

@Component({
  imports: [RouterOutlet, ListaGiocatori, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');

}