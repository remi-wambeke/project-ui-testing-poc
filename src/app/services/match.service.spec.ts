import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MatchService } from './match.service';
import { BetSelection } from '../models/match.model';
import { environment } from '../../environments/environment';

describe('MatchService', () => {
  let service: MatchService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    // 1. Configuration du module de test avec le faux client HTTP
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [MatchService]
    });

    service = TestBed.inject(MatchService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // 2. Vérification de sécurité : s'assure qu'aucune requête HTTP n'est restée "en l'air"
    httpMock.verify();
  });

  it('devrait ajouter une sélection au panier et calculer la cote totale', () => {
    const mockSelection: BetSelection = {
      matchId: 'm1',
      matchLabel: 'France - Espagne',
      choice: 'HOME',
      odd: 2.10
    };

    service.addSelection(mockSelection);

    expect(service.betslip().length).toBe(1);
    expect(service.totalOdds()).toBe(2.10);
  });

  it('devrait charger les matchs via l\'API et mettre à jour les Signals', () => {
    // 3. On déclenche la méthode
    service.loadMatches();

    // Vérification que le spinner de chargement est actif
    expect(service.isLoading()).toBe(true);

    // 4. On intercepte la requête HTTP sortante
    const req = httpMock.expectOne(`${environment.apiUrl}/fixtures?league=1&season=2022`);
    expect(req.request.method).toBe('GET');

    // 5. On simule la réponse (Mock) que l'API de Football renverrait
    const mockApiResponse = {
      response: [
        {
          fixture: { id: 999, date: '2026-06-15T20:00:00+00:00' },
          teams: { home: { name: 'France' }, away: { name: 'Brésil' } }
        }
      ]
    };
    
    // On envoie la fausse réponse au service
    req.flush(mockApiResponse);

    // 6. Vérifications finales après réception des données
    expect(service.isLoading()).toBe(false);
    expect(service.matches().length).toBe(1);
    expect(service.matches()[0].homeTeam).toBe('France');
    expect(service.matches()[0].awayTeam).toBe('Brésil');
  });
});