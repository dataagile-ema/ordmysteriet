// ORDMYSTERIET - Spellogik

class OrdMysteriet {
    constructor() {
        this.currentWord = null;
        this.currentClueIndex = 0;
        this.score = 0;
        this.streak = 0;
        this.bestStreak = 0;
        this.gamesPlayed = 0;
        this.gamesWon = 0;
        this.totalPoints = 0;
        this.gameMode = 'random'; // 'random' eller 'daily'
        this.selectedCategory = null;
        this.dailyCompleted = false;
        this.usedWordsToday = new Set();

        this.loadStats();
        this.checkDailyReset();
    }

    loadStats() {
        const stats = localStorage.getItem('ordmysteriet_stats');
        if (stats) {
            const parsed = JSON.parse(stats);
            this.bestStreak = parsed.bestStreak || 0;
            this.gamesPlayed = parsed.gamesPlayed || 0;
            this.gamesWon = parsed.gamesWon || 0;
            this.totalPoints = parsed.totalPoints || 0;
            this.dailyCompleted = parsed.dailyCompleted || false;
            this.dailyDate = parsed.dailyDate || null;
            this.streak = parsed.currentStreak || 0;
        }

        const highscores = localStorage.getItem('ordmysteriet_highscores');
        this.highscores = highscores ? JSON.parse(highscores) : [];
    }

    saveStats() {
        const stats = {
            bestStreak: this.bestStreak,
            gamesPlayed: this.gamesPlayed,
            gamesWon: this.gamesWon,
            totalPoints: this.totalPoints,
            dailyCompleted: this.dailyCompleted,
            dailyDate: this.dailyDate,
            currentStreak: this.streak
        };
        localStorage.setItem('ordmysteriet_stats', JSON.stringify(stats));
    }

    saveHighscore(name, score) {
        this.highscores.push({
            name,
            score,
            date: new Date().toISOString(),
            streak: this.streak
        });
        this.highscores.sort((a, b) => b.score - a.score);
        this.highscores = this.highscores.slice(0, 10); // Keep top 10
        localStorage.setItem('ordmysteriet_highscores', JSON.stringify(this.highscores));
    }

    checkDailyReset() {
        const today = new Date().toDateString();
        if (this.dailyDate !== today) {
            this.dailyCompleted = false;
            this.dailyDate = today;
            this.usedWordsToday.clear();
            this.saveStats();
        }
    }

    startGame(mode = 'random', category = null) {
        this.gameMode = mode;
        this.selectedCategory = category;
        this.currentClueIndex = 0;

        if (mode === 'daily') {
            if (this.dailyCompleted) {
                return { error: 'daily_completed' };
            }
            this.currentWord = getDailyWord();
        } else {
            this.currentWord = getRandomWord(category);
        }

        return {
            category: this.currentWord.category,
            clue: this.currentWord.clues[0],
            clueNumber: 1,
            totalClues: 5
        };
    }

    getNextClue() {
        if (this.currentClueIndex >= 4) {
            return null; // Inga fler ledtrådar
        }

        this.currentClueIndex++;
        return {
            clue: this.currentWord.clues[this.currentClueIndex],
            clueNumber: this.currentClueIndex + 1,
            totalClues: 5
        };
    }

    makeGuess(guess) {
        const normalizedGuess = guess.toUpperCase().trim();
        const normalizedAnswer = this.currentWord.word.toUpperCase().trim();

        const isCorrect = normalizedGuess === normalizedAnswer;

        if (isCorrect) {
            // Beräkna poäng baserat på antal använda ledtrådar
            const cluesUsed = this.currentClueIndex + 1;
            const basePoints = 6 - cluesUsed; // 5, 4, 3, 2, 1 poäng

            // Streak bonus
            this.streak++;
            const streakBonus = Math.floor(this.streak / 3); // +1 för varje 3 i rad

            const roundPoints = basePoints + streakBonus;

            this.score += roundPoints;
            this.totalPoints += roundPoints;
            this.gamesWon++;
            this.gamesPlayed++;

            if (this.streak > this.bestStreak) {
                this.bestStreak = this.streak;
            }

            if (this.gameMode === 'daily') {
                this.dailyCompleted = true;
            }

            this.saveStats();

            return {
                correct: true,
                word: this.currentWord.word,
                points: roundPoints,
                basePoints,
                streakBonus,
                streak: this.streak,
                totalScore: this.score,
                cluesUsed
            };
        } else {
            return {
                correct: false,
                cluesRemaining: 4 - this.currentClueIndex
            };
        }
    }

    giveUp() {
        this.streak = 0;
        this.gamesPlayed++;
        this.saveStats();

        return {
            word: this.currentWord.word,
            category: this.currentWord.category
        };
    }

    getStats() {
        const winRate = this.gamesPlayed > 0
            ? Math.round((this.gamesWon / this.gamesPlayed) * 100)
            : 0;

        return {
            gamesPlayed: this.gamesPlayed,
            gamesWon: this.gamesWon,
            winRate,
            totalPoints: this.totalPoints,
            currentStreak: this.streak,
            bestStreak: this.bestStreak,
            highscores: this.highscores
        };
    }

    getCategories() {
        return Object.keys(WORD_BANK).map(key => ({
            id: key,
            name: key.charAt(0).toUpperCase() + key.slice(1),
            wordCount: WORD_BANK[key].length
        }));
    }

    resetStats() {
        this.score = 0;
        this.streak = 0;
        this.bestStreak = 0;
        this.gamesPlayed = 0;
        this.gamesWon = 0;
        this.totalPoints = 0;
        this.dailyCompleted = false;
        this.highscores = [];

        localStorage.removeItem('ordmysteriet_stats');
        localStorage.removeItem('ordmysteriet_highscores');
    }
}

// Global spelinstans
let game;

// UI Controller
const UI = {
    screens: {
        menu: document.getElementById('menu-screen'),
        game: document.getElementById('game-screen'),
        result: document.getElementById('result-screen'),
        stats: document.getElementById('stats-screen'),
        categories: document.getElementById('categories-screen')
    },

    init() {
        game = new OrdMysteriet();
        this.bindEvents();
        this.updateMenuStats();
        this.showScreen('menu');
    },

    showScreen(screenName) {
        Object.values(this.screens).forEach(screen => {
            if (screen) screen.classList.remove('active');
        });
        if (this.screens[screenName]) {
            this.screens[screenName].classList.add('active');
        }
    },

    bindEvents() {
        // Meny-knappar
        document.getElementById('btn-play')?.addEventListener('click', () => {
            this.startNewGame('random');
        });

        document.getElementById('btn-daily')?.addEventListener('click', () => {
            this.startNewGame('daily');
        });

        document.getElementById('btn-categories')?.addEventListener('click', () => {
            this.showCategoriesScreen();
        });

        document.getElementById('btn-stats')?.addEventListener('click', () => {
            this.showStatsScreen();
        });

        // Spel-knappar
        document.getElementById('btn-guess')?.addEventListener('click', () => {
            this.handleGuess();
        });

        document.getElementById('btn-next-clue')?.addEventListener('click', () => {
            this.showNextClue();
        });

        document.getElementById('btn-give-up')?.addEventListener('click', () => {
            this.handleGiveUp();
        });

        // Input enter-tangent
        document.getElementById('guess-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleGuess();
            }
        });

        // Resultat-knappar
        document.getElementById('btn-play-again')?.addEventListener('click', () => {
            this.startNewGame(game.gameMode, game.selectedCategory);
        });

        document.getElementById('btn-back-menu')?.addEventListener('click', () => {
            this.showScreen('menu');
            this.updateMenuStats();
        });

        // Tillbaka-knappar
        document.querySelectorAll('.btn-back').forEach(btn => {
            btn.addEventListener('click', () => {
                this.showScreen('menu');
                this.updateMenuStats();
            });
        });

        // Kategori-val
        document.getElementById('category-list')?.addEventListener('click', (e) => {
            const categoryBtn = e.target.closest('.category-btn');
            if (categoryBtn) {
                const category = categoryBtn.dataset.category;
                this.startNewGame('random', category);
            }
        });
    },

    startNewGame(mode, category = null) {
        const result = game.startGame(mode, category);

        if (result.error === 'daily_completed') {
            this.showDailyCompletedMessage();
            return;
        }

        this.updateGameUI(result);
        this.showScreen('game');
        this.clearGuessInput();

        // Uppdatera mode-indikator
        const modeText = mode === 'daily' ? 'Dagens Utmaning' :
            category ? `Kategori: ${category.charAt(0).toUpperCase() + category.slice(1)}` :
                'Slumpmässigt';
        document.getElementById('game-mode-indicator').textContent = modeText;
    },

    updateGameUI(data) {
        // Uppdatera kategori
        document.getElementById('current-category').textContent =
            data.category.charAt(0).toUpperCase() + data.category.slice(1);

        // Uppdatera ledtråd
        this.showClue(data.clue, data.clueNumber);

        // Uppdatera ledtrådsräknare
        this.updateClueCounter(data.clueNumber);

        // Uppdatera poäng-potential
        this.updatePointsPotential(data.clueNumber);

        // Aktivera/inaktivera nästa-ledtråd-knapp
        const nextClueBtn = document.getElementById('btn-next-clue');
        if (nextClueBtn) {
            nextClueBtn.disabled = data.clueNumber >= 5;
        }
    },

    showClue(clueText, clueNumber) {
        const clueElement = document.getElementById('current-clue');
        const clueContainer = document.getElementById('clue-container');

        // Animera in ny ledtråd
        clueContainer.classList.add('clue-reveal');
        clueElement.textContent = `"${clueText}"`;

        setTimeout(() => {
            clueContainer.classList.remove('clue-reveal');
        }, 500);
    },

    updateClueCounter(current) {
        const dots = document.querySelectorAll('.clue-dot');
        dots.forEach((dot, index) => {
            dot.classList.remove('active', 'used');
            if (index < current - 1) {
                dot.classList.add('used');
            } else if (index === current - 1) {
                dot.classList.add('active');
            }
        });
    },

    updatePointsPotential(cluesUsed) {
        const points = 6 - cluesUsed;
        const potentialElement = document.getElementById('points-potential');
        if (potentialElement) {
            potentialElement.textContent = points;
            potentialElement.className = `points-value points-${points}`;
        }
    },

    showNextClue() {
        const result = game.getNextClue();
        if (result) {
            this.showClue(result.clue, result.clueNumber);
            this.updateClueCounter(result.clueNumber);
            this.updatePointsPotential(result.clueNumber);

            const nextClueBtn = document.getElementById('btn-next-clue');
            if (nextClueBtn && result.clueNumber >= 5) {
                nextClueBtn.disabled = true;
            }
        }
    },

    handleGuess() {
        const input = document.getElementById('guess-input');
        const guess = input.value.trim();

        if (!guess) {
            this.shakeInput();
            return;
        }

        const result = game.makeGuess(guess);

        if (result.correct) {
            this.showWinResult(result);
        } else {
            this.showWrongGuess(result);
        }
    },

    showWrongGuess(result) {
        const input = document.getElementById('guess-input');
        this.shakeInput();

        // Visa meddelande
        const feedback = document.getElementById('guess-feedback');
        if (feedback) {
            feedback.textContent = result.cluesRemaining > 0
                ? `Fel! ${result.cluesRemaining} ledtrådar kvar`
                : 'Fel! Inga fler ledtrådar';
            feedback.classList.add('show', 'wrong');

            setTimeout(() => {
                feedback.classList.remove('show', 'wrong');
            }, 2000);
        }

        input.value = '';
    },

    shakeInput() {
        const input = document.getElementById('guess-input');
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
    },

    showWinResult(result) {
        this.showScreen('result');

        document.getElementById('result-word').textContent = result.word;
        document.getElementById('result-points').textContent = `+${result.points}`;
        document.getElementById('result-clues-used').textContent = result.cluesUsed;
        document.getElementById('result-streak').textContent = result.streak;
        document.getElementById('result-total').textContent = result.totalScore;

        // Visa bonus om det finns
        const bonusElement = document.getElementById('result-bonus');
        if (bonusElement) {
            if (result.streakBonus > 0) {
                bonusElement.textContent = `+${result.streakBonus} streak bonus!`;
                bonusElement.classList.add('show');
            } else {
                bonusElement.classList.remove('show');
            }
        }

        // Lägg till success-klass för animation
        const resultCard = document.querySelector('.result-card');
        resultCard?.classList.add('success');

        // Konfetti!
        this.triggerConfetti();
    },

    handleGiveUp() {
        const result = game.giveUp();
        this.showLoseResult(result);
    },

    showLoseResult(result) {
        this.showScreen('result');

        document.getElementById('result-word').textContent = result.word;
        document.getElementById('result-points').textContent = '0';
        document.getElementById('result-clues-used').textContent = '-';
        document.getElementById('result-streak').textContent = '0';
        document.getElementById('result-total').textContent = game.score;

        const bonusElement = document.getElementById('result-bonus');
        bonusElement?.classList.remove('show');

        const resultCard = document.querySelector('.result-card');
        resultCard?.classList.remove('success');
        resultCard?.classList.add('gave-up');
    },

    showDailyCompletedMessage() {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal">
                <h2>Redan spelad!</h2>
                <p>Du har redan klarat dagens utmaning. Kom tillbaka imorgon för ett nytt ord!</p>
                <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove()">OK</button>
            </div>
        `;
        document.body.appendChild(modal);
    },

    showCategoriesScreen() {
        const categories = game.getCategories();
        const list = document.getElementById('category-list');

        list.innerHTML = categories.map(cat => `
            <button class="category-btn" data-category="${cat.id}">
                <span class="category-icon">${this.getCategoryIcon(cat.id)}</span>
                <span class="category-name">${cat.name}</span>
                <span class="category-count">${cat.wordCount} ord</span>
            </button>
        `).join('');

        this.showScreen('categories');
    },

    getCategoryIcon(category) {
        const icons = {
            djur: '🦁',
            mat: '🍕',
            platser: '🌍',
            yrken: '👨‍🔬',
            natur: '🌋',
            föremål: '🔮',
            sport: '⚽',
            kultur: '🎭'
        };
        return icons[category] || '❓';
    },

    showStatsScreen() {
        const stats = game.getStats();

        document.getElementById('stat-games').textContent = stats.gamesPlayed;
        document.getElementById('stat-wins').textContent = stats.gamesWon;
        document.getElementById('stat-winrate').textContent = `${stats.winRate}%`;
        document.getElementById('stat-points').textContent = stats.totalPoints;
        document.getElementById('stat-streak').textContent = stats.currentStreak;
        document.getElementById('stat-best-streak').textContent = stats.bestStreak;

        // Highscore-lista
        const highscoreList = document.getElementById('highscore-list');
        if (stats.highscores.length > 0) {
            highscoreList.innerHTML = stats.highscores.map((hs, i) => `
                <div class="highscore-item">
                    <span class="rank">#${i + 1}</span>
                    <span class="name">${hs.name || 'Spelare'}</span>
                    <span class="score">${hs.score} p</span>
                </div>
            `).join('');
        } else {
            highscoreList.innerHTML = '<p class="no-scores">Inga highscores ännu</p>';
        }

        this.showScreen('stats');
    },

    updateMenuStats() {
        const stats = game.getStats();
        const streakElement = document.getElementById('menu-streak');
        const pointsElement = document.getElementById('menu-points');

        if (streakElement) streakElement.textContent = stats.currentStreak;
        if (pointsElement) pointsElement.textContent = stats.totalPoints;

        // Uppdatera daily-knappens status
        const dailyBtn = document.getElementById('btn-daily');
        if (dailyBtn) {
            if (game.dailyCompleted) {
                dailyBtn.classList.add('completed');
                dailyBtn.querySelector('.btn-subtitle').textContent = 'Avklarad!';
            } else {
                dailyBtn.classList.remove('completed');
                dailyBtn.querySelector('.btn-subtitle').textContent = 'Samma ord för alla';
            }
        }
    },

    clearGuessInput() {
        const input = document.getElementById('guess-input');
        if (input) input.value = '';
    },

    triggerConfetti() {
        const container = document.getElementById('confetti-container');
        container.innerHTML = '';

        const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#a855f7', '#22c55e'];

        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 1 + 2) + 's';
            container.appendChild(confetti);
        }

        setTimeout(() => {
            container.innerHTML = '';
        }, 3000);
    }
};

// Starta spelet när DOM är redo
document.addEventListener('DOMContentLoaded', () => {
    UI.init();
});
