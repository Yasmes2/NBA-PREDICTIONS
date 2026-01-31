const express = require('express');
const cors = require('cors');
const { teams, liveMatches, upcomingMatches } = require('./data');
const { predictMatch } = require('./strategy');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.get('/api/live', (req, res) => {
    const data = liveMatches.map(match => {
        const homeTeam = teams[match.homeTeamId];
        const awayTeam = teams[match.awayTeamId];
        const prediction = predictMatch(match.homeTeamId, match.awayTeamId);

        return {
            ...match,
            homeTeam: homeTeam.name,
            awayTeam: awayTeam.name,
            prediction
        };
    });
    res.json(data);
});

app.get('/api/upcoming', (req, res) => {
    const data = upcomingMatches.map(match => {
        const homeTeam = teams[match.homeTeamId];
        const awayTeam = teams[match.awayTeamId];
        const prediction = predictMatch(match.homeTeamId, match.awayTeamId);

        return {
            ...match,
            homeTeam: homeTeam.name,
            awayTeam: awayTeam.name,
            prediction
        };
    });
    res.json(data);
});

app.post('/api/bet', (req, res) => {
    const { matchId, market, selection, stake } = req.body;

    // Simulate bet processing
    console.log(`Bet placed: Match ${matchId}, Market ${market}, Selection ${selection}, Stake ${stake}`);

    // Random outcome simulation for demo purposes
    const win = Math.random() > 0.5;

    setTimeout(() => {
        res.json({
            success: true,
            win: win,
            payout: win ? stake * 1.85 : 0, // Mock odds 1.85
            message: win ? "You Won!" : "You Lost!"
        });
    }, 1000);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
