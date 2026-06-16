import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchService } from '../../services/match.service';

@Component({
  selector: 'app-bet-form',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="betslip-container" data-testid="betslip-container" style="background-color: #2a2a2a; padding: 1.5rem; border-radius: 8px; border: 1px solid #333; margin-top: 1.5rem;">
      <h2 style="margin-top: 0; border-bottom: 2px solid #ff4400; padding-bottom: 0.5rem;">Mon Panier</h2>
      
      <div *ngIf="matchService.betslip().length === 0" data-testid="betslip-empty-message" style="color: #aaa; font-style: italic;">
        Aucun pari sélectionné. Cliquez sur une cote pour commencer !
      </div>

      <div *ngIf="matchService.betslip().length > 0">
        <ul style="list-style: none; padding: 0; margin: 0;">
          <li *ngFor="let bet of matchService.betslip()" data-testid="betslip-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; border-bottom: 1px solid #444;">
            <div>
              <div style="font-weight: bold;">{{ bet.matchLabel }}</div>
              <div style="font-size: 0.9rem; color: #ccc;">Pari : {{ bet.choice }}</div>
            </div>
            <div style="display: flex; align-items: center; gap: 1rem;">
              <span style="background-color: #ff4400; padding: 0.2rem 0.6rem; border-radius: 4px; font-weight: bold;">{{ bet.odd }}</span>
              <button 
                data-testid="btn-remove-bet"
                (click)="matchService.removeSelection(bet.matchId)"
                style="background: none; border: none; color: #ff4444; cursor: pointer; font-size: 1.2rem;">
                ✕
              </button>
            </div>
          </li>
        </ul>

        <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 2px solid #444; display: flex; justify-content: space-between; align-items: center;">
          <span style="font-size: 1.1rem;">Cote totale :</span>
          <strong data-testid="total-odds-value" style="font-size: 1.5rem; color: #00ff66;">{{ matchService.totalOdds() }}</strong>
        </div>

        <button style="width: 100%; margin-top: 1rem; background-color: #ff4400; color: white; border: none; padding: 0.75rem; font-size: 1rem; font-weight: bold; border-radius: 4px; cursor: pointer;">
          Valider le pari
        </button>
      </div>
    </div>
  `,
  styleUrl: './bet-form.component.css'
})
export class BetFormComponent {
  // Injection moderne du service partagé
  public matchService = inject(MatchService);
}