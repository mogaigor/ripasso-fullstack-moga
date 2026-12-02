import { Routes } from '@angular/router';
import { ListaGiocatori } from './pages/lista-giocatori/lista-giocatori';
import { DettaglioGiocatore } from './pages/dettaglio-giocatore/dettaglio-giocatore';
import { Quintetto } from './pages/quintetto/quintetto';

export const routes: Routes = [
  { path: '',              component: ListaGiocatori },
  { path: 'giocatore/:id', component: DettaglioGiocatore },
  { path: 'quintetto',     component: Quintetto },
  { path: '**',            redirectTo: '' }
];
