import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Giocatore } from '../models/giocatore.model';


@Service()
export class GiocatoreService {
    private http = inject(HttpClient);
    private url = '/api/giocatori';

    getGiocatori(): Observable<Giocatore[]> {
    return this.http.get<Giocatore[]>(this.url);
    }
    getGiocatore(id: number): Observable<Giocatore> {
    return this.http.get<Giocatore>(`${this.url}/${id}`);
    }
      creaIscrizione(o: { utente: string; totale: number; giocatori: number[] })
      : Observable<{ id: number }> {
    return this.http.post<{ id: number }>('/api/iscrizioni', o);
    }
}