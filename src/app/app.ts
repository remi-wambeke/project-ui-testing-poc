import { Component, OnInit, inject } from '@angular/core';
import { MatchService } from './services/match.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false
})
export class AppComponent implements OnInit {
  // On injecte le service public pour l'utiliser dans le HTML
  public matchService = inject(MatchService);

  // OnInit s'exécute automatiquement au chargement de la page
  ngOnInit(): void {
    this.matchService.loadMatches();
  }
}