const liveMatchesContainer = document.getElementById('live-matches');
const upcomingMatchesContainer = document.getElementById('upcoming-matches');
const modal = document.getElementById('bet-modal');
const closeModal = document.getElementsByClassName('close')[0];
const placeBetBtn = document.getElementById('place-bet-btn');
const balanceEl = document.getElementById('balance');

let currentMatchId = null;
let currentBalance = 1000;

async function fetchMatches() {
    try {
        const liveRes = await fetch('/api/live');
        const liveData = await liveRes.json();
        renderMatches(liveData, liveMatchesContainer, true);

        const upcomingRes = await fetch('/api/upcoming');
        const upcomingData = await upcomingRes.json();
        renderMatches(upcomingData, upcomingMatchesContainer, false);
    } catch (error) {
        console.error('Error fetching matches:', error);
    }
}

function renderMatches(matches, container, isLive) {
    container.innerHTML = '';
    matches.forEach(match => {
        const card = document.createElement('div');
        card.className = 'match-card';

        const scoreDisplay = isLive ? `<span class="score">${match.homeScore} - ${match.awayScore}</span>` : 'vs';
        const timeDisplay = isLive ? `<span style="color:red">Live ${match.minute}'</span>` : match.startTime;

        const pred = match.prediction ? match.prediction.predictions : null;
        let predictionHtml = '';
        if (pred) {
            predictionHtml = `
                <div class="predictions">
                    <div class="prediction-item">
                        <span>Winner:</span>
                        <span class="confidence-${pred.winner.confidence}">${pred.winner.pick} (${pred.winner.confidence})</span>
                    </div>
                    <div class="prediction-item">
                        <span>Goals:</span>
                        <span class="confidence-${pred.goals.confidence}">${pred.goals.pick} (${pred.goals.confidence})</span>
                    </div>
                    <div class="prediction-item">
                        <span>BTTS:</span>
                        <span class="confidence-${pred.btts.confidence}">${pred.btts.pick} (${pred.btts.confidence})</span>
                    </div>
                </div>
            `;
        }

        card.innerHTML = `
            <div class="match-header">
                <span>${match.id}</span>
                ${timeDisplay}
            </div>
            <div class="teams">
                ${match.homeTeam} ${scoreDisplay} ${match.awayTeam}
            </div>
            ${predictionHtml}
            <button class="bet-btn" data-id="${match.id}" data-home="${match.homeTeam}" data-away="${match.awayTeam}">Bet Now</button>
        `;
        container.appendChild(card);
    });
}

// Event Delegation for "Bet Now" buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('bet-btn')) {
        const btn = e.target;
        openBetModal(
            parseInt(btn.getAttribute('data-id')),
            btn.getAttribute('data-home'),
            btn.getAttribute('data-away')
        );
    }
});

// Modal Logic
function openBetModal(matchId, homeTeam, awayTeam) {
    currentMatchId = matchId;
    document.getElementById('modal-match-title').innerText = `${homeTeam} vs ${awayTeam}`;
    document.getElementById('bet-result').innerText = '';

    updateSelectionOptions(homeTeam, awayTeam);

    modal.style.display = "block";
}

closeModal.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

document.getElementById('market-select').addEventListener('change', () => {
   // In a real app we would get the team names from state, but here we can just default or store them
   // Re-triggering openBetModal logic partially would be better, but simpler:
   // We will just re-populate based on the currently open match title context if needed
   // For now, let's keep it simple and just update the options based on market type
   // We need the team names which are not easily accessible here without state management.
   // Let's grab them from the modal title.
   const title = document.getElementById('modal-match-title').innerText;
   const [home, away] = title.split(' vs ');
   updateSelectionOptions(home, away);
});

function updateSelectionOptions(homeTeam, awayTeam) {
    const market = document.getElementById('market-select').value;
    const select = document.getElementById('selection-select');
    select.innerHTML = '';

    let options = [];
    if (market === 'winner') {
        options = [homeTeam, 'Draw', awayTeam];
    } else if (market === 'goals') {
        options = ['Over 2.5', 'Under 2.5'];
    } else if (market === 'btts') {
        options = ['Yes', 'No'];
    }

    options.forEach(opt => {
        const el = document.createElement('option');
        el.value = opt;
        el.innerText = opt;
        select.appendChild(el);
    });
}

placeBetBtn.addEventListener('click', async () => {
    const market = document.getElementById('market-select').value;
    const selection = document.getElementById('selection-select').value;
    const stake = parseFloat(document.getElementById('stake-input').value);

    if (stake > currentBalance) {
        alert("Insufficient funds!");
        return;
    }

    const res = await fetch('/api/bet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            matchId: currentMatchId,
            market,
            selection,
            stake
        })
    });

    const result = await res.json();
    const resultDiv = document.getElementById('bet-result');

    if (result.success) {
        currentBalance -= stake;
        if (result.win) {
            currentBalance += result.payout;
            resultDiv.innerHTML = `<span style="color:#4caf50">${result.message} (+${(result.payout - stake).toFixed(2)})</span>`;
        } else {
            resultDiv.innerHTML = `<span style="color:#f44336">${result.message}</span>`;
        }
        balanceEl.innerText = currentBalance.toFixed(2);
    }
});

// Initial Fetch
fetchMatches();
