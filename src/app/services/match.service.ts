import { Injectable, computed, signal, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BetSelection, Match } from '../models/match.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  private http = inject(HttpClient);

  // --- ÉTAT (SIGNALS) ---
  private betslipSignal = signal<BetSelection[]>([]);
  public readonly betslip = this.betslipSignal.asReadonly();

  private matchesSignal = signal<Match[]>([]);
  public readonly matches = this.matchesSignal.asReadonly();
  
  public readonly isLoading = signal<boolean>(false);
  public readonly errorMessage = signal<string | null>(null); // Signal pour capter les pannes API

  // --- COTE TOTALE ---
  readonly totalOdds = computed(() => {
    const selections = this.betslipSignal();
    if (selections.length === 0) return 0;
    const total = selections.reduce((acc, bet) => acc * bet.odd, 1);
    return Math.round(total * 100) / 100;
  });

  // --- LOGIQUE PANIER ---
  addSelection(selection: BetSelection): void {
    this.betslipSignal.update(current => {
      const filtered = current.filter(bet => bet.matchId !== selection.matchId);
      return [...filtered, selection];
    });
  }

  removeSelection(matchId: string): void {
    this.betslipSignal.update(current => current.filter(bet => bet.matchId !== matchId));
  }

  // --- LOGIQUE API ---
  loadMatches(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null); // Réinitialisation avant l'appel

    const headers = new HttpHeaders({
      'x-rapidapi-key': environment.apiKey,
      'x-rapidapi-host': 'v3.football.api-sports.io'
    });

    this.http.get<any>(`${environment.apiUrl}/fixtures?league=1&season=2022`, { headers })
      .subscribe({
        next: (response) => {
          if (!response || !response.response || response.response.length === 0) {
            this.errorMessage.set("Aucun match disponible pour cette compétition actuellement.");
            this.isLoading.set(false);
            return;
          }

          const mappedMatches: Match[] = response.response.slice(0, 6).map((item: any) => ({
            id: String(item.fixture.id),
            homeTeam: item.teams.home.name,
            awayTeam: item.teams.away.name,
            startTime: new Date(item.fixture.date),
            status: 'PRE_MATCH',
            odds: { home: 1.85, draw: 3.40, away: 4.20 } // Simulation de cotes stables pour le POC
          }));
          
          this.matchesSignal.set(mappedMatches);
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error("Erreur HTTP :", err);
          this.errorMessage.set("Impossible de charger les matchs réels. Veuillez vérifier votre clé API ou votre connexion internet.");
          this.isLoading.set(false);
        }
      });
  }
}