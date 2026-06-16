describe('Parcours de prise de pari (Betslip)', () => {
    beforeEach(() => {
    // Visiter l'application avant chaque test
    cy.visit('/');
    });

    it('devrait permettre à un utilisateur d\'ajouter un pari et voir la cote totale mise à jour', () => {
    // 1. On cherche la carte du premier match
        cy.get('[data-testid^="match-card-"]').first().within(() => {
        // L'utilisateur clique sur la cote de l'équipe à domicile
        cy.get('[data-testid="btn-odd-home"]').click();
    });

    // 2. On vérifie que le panier de paris (betslip) s'ouvre ou se met à jour
    cy.get('[data-testid="betslip-container"]').should('be.visible');
    
    // 3. On vérifie qu'il y a bien 1 sélection dans le panier
    cy.get('[data-testid="betslip-item"]').should('have.length', 1);

    // 4. On vérifie que la cote totale n'est pas vide (et supérieure à 0)
    cy.get('[data-testid="total-odds-value"]')
        .invoke('text')
        .then(parseFloat)
        .should('be.gt', 0);
    });

    it('devrait supprimer un pari du panier', () => {
    // Ajout
        cy.get('[data-testid^="match-card-"]').first().find('[data-testid="btn-odd-draw"]').click();
    
    // Suppression via le bouton dans le panier
        cy.get('[data-testid="btn-remove-bet"]').click();

    // Vérification que le panier est vide ou indique 0 sélections
        cy.get('[data-testid="betslip-empty-message"]').should('be.visible');
    });
});