export interface Match {
    id: string;
    homeTeam: string;
    awayTeam: string;
    startTime: Date;
    status: 'PRE_MATCH' | 'LIVE' | 'FINISHED';
    odds: {
        home: number;
        draw: number;
        away: number;
    };
}

export interface BetSelection {
    matchId: string;
    matchLabel: string;
    choice: 'HOME' | 'DRAW' | 'AWAY';
    odd: number;
}