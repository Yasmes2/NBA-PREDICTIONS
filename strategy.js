const { teams } = require('./data');

function analyzeTeamForm(team) {
    const wins = team.last5.filter(r => r === 'W').length;
    const draws = team.last5.filter(r => r === 'D').length;
    const losses = team.last5.filter(r => r === 'L').length;

    const totalGoalsScored = team.goalsScored.reduce((a, b) => a + b, 0);
    const totalGoalsConceded = team.goalsConceded.reduce((a, b) => a + b, 0);

    const avgGoalsScored = totalGoalsScored / 5;
    const avgGoalsConceded = totalGoalsConceded / 5;

    // Matches where team scored
    const matchesScored = team.goalsScored.filter(g => g > 0).length;

    return { wins, draws, losses, avgGoalsScored, avgGoalsConceded, matchesScored };
}

function predictMatch(homeTeamId, awayTeamId) {
    const homeTeam = teams[homeTeamId];
    const awayTeam = teams[awayTeamId];

    if (!homeTeam || !awayTeam) return null;

    const homeStats = analyzeTeamForm(homeTeam);
    const awayStats = analyzeTeamForm(awayTeam);

    const predictions = {
        winner: {},
        goals: {},
        btts: {}
    };

    // 1X2 Prediction
    // Simple heuristic: compare win counts and goal difference
    let homeScore = homeStats.wins * 3 + homeStats.draws + (homeStats.avgGoalsScored - homeStats.avgGoalsConceded);
    let awayScore = awayStats.wins * 3 + awayStats.draws + (awayStats.avgGoalsScored - awayStats.avgGoalsConceded);

    // Add home advantage
    homeScore += 1;

    if (homeScore > awayScore + 2) {
        predictions.winner = { pick: "Home", confidence: "High" };
    } else if (homeScore > awayScore) {
        predictions.winner = { pick: "Home", confidence: "Medium" };
    } else if (awayScore > homeScore + 2) {
        predictions.winner = { pick: "Away", confidence: "High" };
    } else if (awayScore > homeScore) {
        predictions.winner = { pick: "Away", confidence: "Medium" };
    } else {
        predictions.winner = { pick: "Draw", confidence: "Low" };
    }

    // Over/Under 2.5 Prediction
    const avgTotalGoals = (homeStats.avgGoalsScored + homeStats.avgGoalsConceded + awayStats.avgGoalsScored + awayStats.avgGoalsConceded) / 2;
    if (avgTotalGoals > 2.8) {
        predictions.goals = { pick: "Over 2.5", confidence: "High" };
    } else if (avgTotalGoals > 2.5) {
        predictions.goals = { pick: "Over 2.5", confidence: "Medium" };
    } else if (avgTotalGoals < 2.0) {
        predictions.goals = { pick: "Under 2.5", confidence: "High" };
    } else {
        predictions.goals = { pick: "Under 2.5", confidence: "Low" };
    }

    // BTTS Prediction
    const bttsProb = (homeStats.matchesScored + awayStats.matchesScored) / 10; // Simple ratio
    if (bttsProb > 0.8) {
        predictions.btts = { pick: "Yes", confidence: "High" };
    } else if (bttsProb > 0.6) {
        predictions.btts = { pick: "Yes", confidence: "Medium" };
    } else {
        predictions.btts = { pick: "No", confidence: "Medium" };
    }

    return {
        match: `${homeTeam.name} vs ${awayTeam.name}`,
        predictions
    };
}

module.exports = { predictMatch };
