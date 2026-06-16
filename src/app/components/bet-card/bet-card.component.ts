import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Match } from '../../models/match.model';
import { MatchService } from '../../services/match.service';

@Component({
  selector: 'app-bet-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bet-card" [attr.data-testid]="'match-card-' + match.id" style="background-color: #0b0b0b; border: 1px solid #1a1a1a; border-radius: 8px; padding: 1.25rem; display: flex; flex-direction: column; gap: 1rem;">
      <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.75rem; color: #555; text-transform: uppercase; font-weight: 600;">
        <span>⚽ Football</span>
        <span>{{ match.startTime | date:'dd/MM à HH:mm' }}</span>
      </div>
      
      <div class="teams" data-testid="match-teams" style="font-weight: 600; font-size: 1.05rem; color: #ffffff; padding: 0.1rem 0;">
        {{ match.homeTeam }} <span style="color: #ff5500; font-weight: 400; font-size: 0.85rem; margin: 0 0.2rem;">vs</span> {{ match.awayTeam }}
      </div>
      
      <div class="odds-container" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem;">
        <button data-testid="btn-odd-home" (click)="onBet('HOME', match.odds.home)" style="background-color: #141414; border: 1px solid #222; color: #ffffff; border-radius: 6px; padding: 0.6rem; cursor: pointer; text-align: center; transition: background 0.2s;">
          <span style="color: #666; font-size: 0.7rem; display: block; margin-bottom: 0.1rem; font-weight: bold;">1</span>
          <strong style="color: #ff5500; font-size: 1rem;">{{ match.odds.home }}</strong>
        </button>
        
        <button data-testid="btn-odd-draw" (click)="onBet('DRAW', match.odds.draw)" style="background-color: #141414; border: 1px solid #222; color: #ffffff; border-radius: 6px; padding: 0.6rem; cursor: pointer; text-align: center; transition: background 0.2s;">
          <span style="color: #666; font-size: 0.7rem; display: block; margin-bottom: 0.1rem; font-weight: bold;">N</span>
          <strong style="color: #ff5500; font-size: 1rem;">{{ match.odds.draw }}</strong>
        </button>
        
        <button data-testid="btn-odd-away" (click)="onBet('AWAY', match.odds.away)" style="background-color: #141414; border: 1px solid #222; color: #ffffff; border-radius: 6px; padding: 0.6rem; cursor: pointer; text-align: center; transition: background 0.2s;">
          <span style="color: #666; font-size: 0.7rem; display: block; margin-bottom: 0.1rem; font-weight: bold;">2</span>
          <strong style="color: #ff5500; font-size: 1rem;">{{ match.odds.away }}</strong>
        </button>
      </div>
    </div>
  `,
  styleUrl: './bet-card.component.css'
})
export class BetCardComponent {
  @Input({ required: true }) match!: Match;
  private matchService = inject(MatchService);

  onBet(choice: 'HOME' | 'DRAW' | 'AWAY', odd: number): void {
    this.matchService.addSelection({
      matchId: this.match.id,
      matchLabel: `${this.match.homeTeam} - ${this.match.awayTeam}`,
      choice,
      odd
    });
  }
}