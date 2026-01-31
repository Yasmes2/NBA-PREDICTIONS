const teams = {
    1: { id: 1, name: "Real Madrid", last5: ["W", "W", "D", "W", "W"], goalsScored: [3, 2, 1, 4, 2], goalsConceded: [1, 0, 1, 1, 0] },
    2: { id: 2, name: "Barcelona", last5: ["W", "L", "W", "W", "D"], goalsScored: [2, 0, 3, 2, 1], goalsConceded: [1, 2, 0, 1, 1] },
    3: { id: 3, name: "Manchester City", last5: ["W", "W", "W", "W", "W"], goalsScored: [4, 3, 2, 5, 1], goalsConceded: [0, 1, 0, 0, 0] },
    4: { id: 4, name: "Liverpool", last5: ["D", "W", "L", "W", "D"], goalsScored: [1, 2, 0, 3, 2], goalsConceded: [1, 1, 1, 0, 2] },
    5: { id: 5, name: "Bayern Munich", last5: ["L", "W", "W", "D", "W"], goalsScored: [1, 4, 3, 2, 2], goalsConceded: [2, 0, 1, 2, 0] },
    6: { id: 6, name: "PSG", last5: ["W", "W", "W", "L", "W"], goalsScored: [3, 2, 4, 1, 2], goalsConceded: [1, 0, 1, 2, 0] },
    7: { id: 7, name: "Juventus", last5: ["D", "D", "W", "L", "W"], goalsScored: [0, 1, 2, 0, 1], goalsConceded: [0, 1, 0, 1, 0] },
    8: { id: 8, name: "Inter Milan", last5: ["W", "W", "L", "W", "W"], goalsScored: [2, 3, 0, 2, 1], goalsConceded: [0, 1, 2, 0, 0] }
};

const liveMatches = [
    { id: 101, homeTeamId: 1, awayTeamId: 2, homeScore: 1, awayScore: 1, minute: 65 },
    { id: 102, homeTeamId: 3, awayTeamId: 4, homeScore: 2, awayScore: 0, minute: 34 }
];

const upcomingMatches = [
    { id: 201, homeTeamId: 5, awayTeamId: 6, startTime: "20:00" },
    { id: 202, homeTeamId: 7, awayTeamId: 8, startTime: "21:45" }
];

module.exports = { teams, liveMatches, upcomingMatches };
