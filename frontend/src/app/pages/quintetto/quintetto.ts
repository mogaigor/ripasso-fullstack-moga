import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QuintettoService } from '../../services/quintetto-service';
import { GiocatoreService } from '../../services/giocatore-service';

@Component({
  selector: 'app-quintetto',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './quintetto.html'
})
export class Quintetto {
  quintetto = inject(QuintettoService);
  private service = inject(GiocatoreService);
  utente = '';
  esito = signal('');

  conferma() {
    this.service.creaIscrizione({
        utente: this.utente,
        totale: this.quintetto.totale,
        giocatori: this.quintetto.giocatori.map(g => g.id)  // solo gli id
      })
      .subscribe({
        next: r => { this.esito.set('Iscrizione n. ' + r.id);
                     this.quintetto.svuota(); },
        error: e => this.esito.set('Errore ' + e.status)
      });
  }
}