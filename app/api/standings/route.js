export async function GET() {
  const standings = [
  
    { rank: 1, team: "Galatasaray",   played: 22, win: 17, draw: 4, loss: 1, goalsFor: 55, goalsAgainst: 15, goalDiff: 40, points: 55 },
    { rank: 2, team: "Fenerbahçe",    played: 22, win: 15, draw: 7, loss: 0, goalsFor: 51, goalsAgainst: 20, goalDiff: 31, points: 55 },
    { rank: 3, team: "Trabzonspor",   played: 22, win: 13, draw: 6, loss: 3, goalsFor: 43, goalsAgainst: 26, goalDiff: 17, points: 45 },
    { rank: 4, team: "Göztepe",       played: 22, win: 11, draw: 8, loss: 3, goalsFor: 27, goalsAgainst: 12, goalDiff: 15, points: 41 },
    { rank: 5, team: "Beşiktaş",      played: 22, win: 11, draw: 7, loss: 4, goalsFor: 40, goalsAgainst: 29, goalDiff: 11, points: 40 },
    { rank: 6, team: "Başakşehir",    played: 22, win: 9,  draw: 6, loss: 7, goalsFor: 38, goalsAgainst: 25, goalDiff: 13, points: 33 },
    { rank: 7, team: "Kocaelispor",   played: 22, win: 8,  draw: 6, loss: 8, goalsFor: 21, goalsAgainst: 22, goalDiff: -1, points: 30 },
    { rank: 8, team: "Samsunspor",    played: 22, win: 7,  draw: 9, loss: 6, goalsFor: 25, goalsAgainst: 27, goalDiff: -2, points: 30 },
    { rank: 9, team: "Gaziantep FK",  played: 22, win: 7,  draw: 7, loss: 8, goalsFor: 29, goalsAgainst: 38, goalDiff: -9, points: 28 },
    { rank: 10, team: "Alanyaspor",   played: 22, win: 5,  draw: 11, loss: 6, goalsFor: 24, goalsAgainst: 25, goalDiff: -1, points: 26 },
    { rank: 11, team: "Gençlerbirliği", played: 22, win: 6, draw: 5, loss: 11, goalsFor: 28, goalsAgainst: 33, goalDiff: -5, points: 23 },
    { rank: 12, team: "Antalyaspor",  played: 22, win: 6,  draw: 5, loss: 11, goalsFor: 22, goalsAgainst: 35, goalDiff: -13, points: 23 },
    { rank: 13, team: "Rizespor",     played: 22, win: 4,  draw: 9, loss: 9, goalsFor: 26, goalsAgainst: 35, goalDiff: -9, points: 21 },
    { rank: 14, team: "Konyaspor",    played: 22, win: 4,  draw: 8, loss: 10, goalsFor: 25, goalsAgainst: 35, goalDiff: -10, points: 20 },
    { rank: 15, team: "Kasımpaşa",    played: 22, win: 4,  draw: 7, loss: 11, goalsFor: 19, goalsAgainst: 31, goalDiff: -12, points: 19 },
    { rank: 16, team: "Eyüpspor",     played: 22, win: 4,  draw: 6, loss: 12, goalsFor: 18, goalsAgainst: 35, goalDiff: -17, points: 18 },
    { rank: 17, team: "Kayserispor",  played: 22, win: 2,  draw: 10, loss: 10, goalsFor: 17, goalsAgainst: 43, goalDiff: -26, points: 16 },
    { rank: 18, team: "Karagümrük",   played: 22, win: 3,  draw: 3, loss: 16, goalsFor: 20, goalsAgainst: 42, goalDiff: -22, points: 12 }
  
  ];

  return Response.json(standings);
}
