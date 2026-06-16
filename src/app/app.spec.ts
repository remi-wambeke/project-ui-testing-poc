import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app'; // La bonne classe !
import { HttpClientTestingModule } from '@angular/common/http/testing'; // Pour simuler l'API
import { BetCardComponent } from './components/bet-card/bet-card.component';
import { BetFormComponent } from './components/bet-form/bet-form.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    // On configure un "faux" module Angular juste pour ce test
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      imports: [
        HttpClientTestingModule, // Empêche le test de faire de vraies requêtes réseau
        BetCardComponent,        // On déclare notre composant de carte
        BetFormComponent         // On déclare notre composant de panier
      ],
    }).compileComponents();
  });

  it('devrait créer l\'application principale', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy(); // Vérifie que le composant se lance sans crasher
  });
});