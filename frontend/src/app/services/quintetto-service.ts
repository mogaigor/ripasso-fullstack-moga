import { Service } from '@angular/core';
import { Giocatore } from '../models/giocatore.model';

@Service()
export class QuintettoService {
  giocatori: Giocatore[] = [];
  aggiungi(g: Giocatore) { this.giocatori.push(g); }
  get totale() {
    return this.giocatori.reduce((s, g) => s + g.valutazione_fanta, 0);
  }
  svuota() { this.giocatori = []; }

}

