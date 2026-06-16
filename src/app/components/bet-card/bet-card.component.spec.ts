import { render, screen, fireEvent } from '@testing-library/angular';
import { BetCardComponent } from './bet-card.component';
import { MatchService } from '../../services/match.service';
import { Match } from '../../models/match.model';
import { vi } from 'vitest';

describe('BetCardComponent', () => {
    const mockMatch: Match = {
        id: 'm1',
        homeTeam: 'Real Madrid',
        awayTeam: 'Barcelone',
        startTime: new Date(),
        status: 'PRE_MATCH',
        odds: { home: 1.8, draw: 3.2, away: 4.5 }
    };

    it('devrait afficher les équipes correctement', async () => {
    await render(BetCardComponent, {
        componentInputs: { match: mockMatch },
        providers: [MatchService]
    });

        const teamsDisplay = screen.getByTestId('match-teams');
        expect(teamsDisplay.textContent).toContain('Real Madrid vs Barcelone');
    });

    it('devrait appeler le service lors du clic sur une cote', async () => {
    // L'équivalent Vitest de jasmine.createSpyObj
    const matchServiceSpy = { 
        addSelection: vi.fn() 
    };

    await render(BetCardComponent, {
        componentInputs: { match: mockMatch },
        providers: [
        { provide: MatchService, useValue: matchServiceSpy }
        ]
    });

    // L'utilisateur clique sur la victoire à domicile
    const homeBtn = screen.getByTestId('btn-odd-home');
    fireEvent.click(homeBtn);

    // Vérification
    expect(matchServiceSpy.addSelection).toHaveBeenCalledWith({
        matchId: 'm1',
        matchLabel: 'Real Madrid - Barcelone',
        choice: 'HOME',
        odd: 1.8
    });
    });
});