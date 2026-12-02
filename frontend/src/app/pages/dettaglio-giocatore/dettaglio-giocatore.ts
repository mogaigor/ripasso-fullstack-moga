import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GiocatoreService } from '../../services/giocatore-service';
import { Giocatore } from '../../models/giocatore.model';
import { QuintettoService } from '../../services/quintetto-service';

@Component({
  imports: [RouterLink],
  selector: 'app-dettaglio-giocatore',
  styleUrl: './dettaglio-giocatore.css',
  templateUrl: './dettaglio-giocatore.html',
})
export class DettaglioGiocatore implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(GiocatoreService);
  giocatore = signal<Giocatore | null>(null);
  errore = signal('');
  quintetto = inject(QuintettoService);
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getGiocatore(id).subscribe({
      next: g => this.giocatore.set(g),
      error: e => this.errore.set(e.status === 404
                    ? 'Giocatore inesistente' : 'Errore server')
    });
  }
}
