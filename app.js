// --- Application Logic & Views ---

document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.getElementById('main-content');

    // --- Render Functions ---

    // 1. Dashboard View (Locker Room)
    function renderDashboard() {
        // Compute total score from ProgressManager
        const totalScore = ProgressManager.getTotalScore();
        const progressState = ProgressManager.getState();

        // Calculate max possible score to reach based on unlocked modules
        let globalMaxScore = 0;
        TensesData.forEach((tense, index) => {
            const isUnlocked = tense.unlocked || index === 0;
            if (isUnlocked && tense.maxScore) {
                globalMaxScore += tense.maxScore;
            }
        });

        let gridHtml = '';

        TensesData.forEach((tense, index) => {
            const state = progressState.tenses[tense.id];
            const isUnlocked = tense.unlocked || index === 0; // Simple logic: first is always unlocked for now
            const lockedClass = isUnlocked ? '' : 'locked';
            const icon = isUnlocked ? (state.completed ? '🏆' : '⚽') : '🔒';

            // Render progress bar inside card (dynamically based on the specific tense maxScore)
            const maxScoreForTense = tense.maxScore || 10;
            const progressPct = state.highscore > 0 ? Math.min((state.highscore / maxScoreForTense) * 100, 100) : 0;


            gridHtml += `
                <div class="tense-card ${lockedClass}" data-id="${tense.id}" onclick="app.startTraining('${tense.id}', ${isUnlocked})">
                    <div class="card-header">
                        <span class="tense-level ${tense.level.toLowerCase()}">${tense.level}</span>
                        <span class="tense-icon">${icon}</span>
                    </div>
                    <h3>${tense.name}</h3>
                    <div class="card-stats">
                        <div class="stat-row">
                            <span>Highscore</span>
                            <span class="stat-val ${state.highscore > 0 ? 'highlight' : ''}">${state.highscore} <span style="font-size: 0.7em; color: var(--clr-text-secondary);">/ ${tense.maxScore || 10}</span></span>
                        </div>
                    </div>
                    <div class="card-progress-bar">
                        <div class="progress-fill" style="width: ${progressPct}%"></div>
                    </div>
                </div>
            `;
        });

        // Get Leaderboard HTML
        const leaderboardData = ProgressManager.getLeaderboard();
        let leaderboardHtml = '';
        leaderboardData.forEach((player, index) => {
            const rankClass = index < 3 ? `rank-${index + 1}` : 'rank-other';
            const userClass = player.isUser ? 'is-user highlight' : '';
            leaderboardHtml += `
                <div class="leaderboard-item ${rankClass} ${userClass}">
                    <div class="lb-rank">#${index + 1}</div>
                    <div class="lb-name">${player.name}</div>
                    <div class="lb-score scoreboard-value">${player.score} PTS</div>
                </div>
            `;
        });

        // Update Header
        const usernameDisplay = document.querySelector('.user-name');
        const levelBadge = document.querySelector('.level-badge');
        if (usernameDisplay) usernameDisplay.textContent = ProgressManager.getUsername();
        if (levelBadge) {
            const currentLevel = ProgressManager.getCurrentLevel();
            levelBadge.textContent = currentLevel;
            // Additional styling for level badge could be applied here
        }

        mainContent.innerHTML = `
            <div class="container animate-enter" id="dashboard-view">
                
                <!-- Jumbotron Scoreboard -->
                <div class="jumbotron-scoreboard">
                    <div class="jumbo-inner">
                        <div class="jumbo-title">Global Rating</div>
                        <div class="jumbo-score scoreboard-value">${totalScore} <span style="font-size: 0.5em; color: var(--clr-text-secondary);">/ ${globalMaxScore}</span></div>
                        <div class="jumbo-subtitle">Total Points Earned</div>
                    </div>
                    <div class="jumbo-lights">
                        <div class="light red"></div>
                        <div class="light yellow"></div>
                        <div class="light green on"></div>
                    </div>
                </div>

                <!-- Leaderboard Section -->
                <div class="leaderboard-section">
                    <h2 class="section-title">🏆 Top Scorer Leaderboard</h2>
                    <div class="leaderboard-list">
                        ${leaderboardHtml}
                    </div>
                </div>
                
                <h2 class="section-title">Playbook (Tenses)</h2>
                
                <!-- Tense Grid -->
                <div class="tense-grid">
                    ${gridHtml}
                </div>
            </div>
        `;
    }

    // --- 2. Training Ground View ---

    let currentTenseId = null;
    let currentQuestionIndex = 0;
    let activeQuestions = [];
    let currentStreak = 0; // Total session score
    let timerInterval;
    let secondsRemaining = 60; // Example shot clock

    function renderTrainingGround(tenseId) {
        currentTenseId = tenseId;
        const tenseInfo = TensesData.find(t => t.id === tenseId);

        // Filter questions for this tense
        activeQuestions = JSON_QuestionBank.filter(q => q.tense === tenseId);
        currentQuestionIndex = 0;
        currentStreak = 0;
        secondsRemaining = 120;

        mainContent.innerHTML = `
            <div class="container animate-enter" id="training-view">
                
                <div class="training-header">
                    <button class="btn-back" onclick="app.renderDashboard()">← Back to Locker Room</button>
                    <h2>Training: ${tenseInfo.name}</h2>
                    <div class="widget-row">
                        <div class="streak-widget">Score <span id="streak-counter" class="scoreboard-value">0</span></div>
                        <div class="shot-clock" id="shot-clock">01:00</div>
                    </div>
                </div>

                <!-- XP Progress Bar -->
                <div class="xp-bar-container" style="width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 4px; margin-bottom: 1rem; overflow: hidden;">
                    <div id="xp-bar-fill" style="width: 0%; height: 100%; background: var(--clr-neon-green); transition: width 0.3s ease; box-shadow: var(--shadow-neon-green);"></div>
                </div>

                <!-- Tactics Board (Theory) -->
                <div class="tactics-board collapsed" id="tactics-board">
                    <div class="tactics-header" onclick="app.toggleTactics()">
                        <h3>📋 Tactics Board (Theory)</h3>
                        <span class="toggle-icon">▼</span>
                    </div>
                    <div class="tactics-content">
                        ${getTacticsContent(tenseId)}
                    </div>
                </div>

                <!-- Play Area -->
                <div class="play-area jumbotron-scoreboard" id="play-area" style="margin-bottom: 0;">
                    <div id="question-container" style="width: 100%; text-align: center;">
                        <!-- Question rendered here -->
                    </div>
                </div>
            </div>
        `;

        // Start Clock
        app.startClock();
        // Render first question
        renderQuestion();
    }

    function renderQuestion() {
        if (currentQuestionIndex >= activeQuestions.length) {
            endTraining();
            return;
        }

        // Update XP Bar
        const xpBarFill = document.getElementById('xp-bar-fill');
        if (xpBarFill) {
            const progressPercent = (currentQuestionIndex / activeQuestions.length) * 100;
            xpBarFill.style.width = `${progressPercent}%`;
        }

        const q = activeQuestions[currentQuestionIndex];
        const container = document.getElementById('question-container');

        // Split context sentence by blank (___)
        const parts = q.context_sentence.split('___');

        // Construct the sentence with dynamic blanks
        let sentenceHtml = '';
        for (let i = 0; i < parts.length; i++) {
            sentenceHtml += parts[i];
            // If it's not the last part, append a blank space
            if (i < parts.length - 1) {
                // If there are multiple blanks, give the first one an ID for the animation/text replacement script to hook onto
                const blankId = i === 0 ? 'id="blank-space"' : '';
                sentenceHtml += ` <span ${blankId} class="blank-space">_____</span> `;
            }
        }

        let optionsHtml = '';
        if (q.type === 'fill_in_the_gap') {
            optionsHtml = `
                <div class="fill-gap-container" style="margin-top: 1.5rem;">
                    <input type="text" id="fill-gap-input" placeholder="Type your answer..." style="padding: 1rem; font-size: 1.2rem; border-radius: 8px; border: 2px solid var(--clr-neon-green); background: rgba(0,0,0,0.5); color: #fff; width: 80%; max-width: 300px; text-align: center; margin-bottom: 1rem;">
                    <br>
                    <button class="btn-option" onclick="app.checkFillGapAnswer()" style="width: auto; padding: 0.8rem 2rem;">Submit</button>
                </div>
            `;
        } else {
            // Generate options (correct + distractors) shuffled
            let options = [q.correct_answer, ...q.distractors];
            options = options.sort(() => Math.random() - 0.5);

            optionsHtml = '<div class="options-grid">';
            options.forEach(opt => {
                // Escape any single quotes for the inline onClick handler
                const safeOpt = opt.replace(/'/g, "\\'");
                optionsHtml += `<button class="btn-option" onclick="app.checkAnswer('${safeOpt}')">${opt}</button>`;
            });
            optionsHtml += '</div>';
        }

        container.innerHTML = `
            <div class="animate-enter">
                <div class="question-text">
                    ${sentenceHtml}
                </div>
                ${optionsHtml}
            </div>
        `;
        if (q.type === 'fill_in_the_gap') {
            const inputField = document.getElementById('fill-gap-input');
            if (inputField) {
                inputField.focus();
                inputField.addEventListener('keypress', function (e) {
                    if (e.key === 'Enter') {
                        app.checkFillGapAnswer();
                    }
                });
            }
        }
    }

    function checkFillGapAnswer() {
        const inputField = document.getElementById('fill-gap-input');
        if (!inputField || !inputField.value.trim()) return;
        app.checkAnswer(inputField.value.trim());
    }

    function checkAnswer(selectedOption) {
        const q = activeQuestions[currentQuestionIndex];
        const isCorrect = (selectedOption.toLowerCase() === q.correct_answer.toLowerCase());
        const playArea = document.getElementById('play-area');

        // Since there might be multiple blanks, fill all of them with the selectedOption split by '...' (if it is a composite answer)
        // or just fill the primary one.
        const blankSpaces = document.querySelectorAll('.blank-space');
        const answerParts = selectedOption.split('...');

        blankSpaces.forEach((blank, index) => {
            if (answerParts[index]) {
                blank.textContent = answerParts[index].trim();
            } else {
                blank.textContent = answerParts[0].trim(); // Fallback
            }
        });

        // Reset animation classes
        playArea.classList.remove('pulse-correct', 'pulse-incorrect');
        // Force reflow
        void playArea.offsetWidth;

        // Determine scoring logic based on tense
        let pointsForCorrect = 1;
        let pointsForWrong = -2;

        const currentTenseObj = TensesData.find(t => t.id === currentTenseId);
        const level = currentTenseObj ? currentTenseObj.level : "A2";

        if (level === "A2") {
            pointsForCorrect = 1;
            pointsForWrong = -2;
        } else if (level === "B1") {
            pointsForCorrect = 2;
            pointsForWrong = -1;
        } else if (level === "B2") {
            pointsForCorrect = 3;
            pointsForWrong = -2;
        } else if (level === "C1") {
            pointsForCorrect = 4;
            pointsForWrong = -3;
        }

        if (isCorrect) {
            playArea.classList.add('pulse-correct');
            blankSpaces.forEach(blank => {
                blank.style.color = 'var(--clr-neon-green)';
                blank.style.borderColor = 'var(--clr-neon-green)';
            });
            currentStreak += pointsForCorrect;
            document.getElementById('streak-counter').textContent = currentStreak;

            // Floating score animation
            app.spawnFloatingScore('+' + pointsForCorrect, playArea);

            // Advance question
            currentQuestionIndex++;
            setTimeout(renderQuestion, 1000); // 1 second delay to see green feedback

        } else {
            playArea.classList.add('pulse-incorrect');
            
            blankSpaces.forEach(blank => {
                 blank.style.color = 'var(--clr-neon-red)';
                 blank.style.textDecoration = 'line-through';
            });

            // Deduct from total score
            currentStreak += pointsForWrong;
            document.getElementById('streak-counter').textContent = currentStreak;

            // Floating score animation for negative points
            app.spawnFloatingScore(pointsForWrong.toString(), playArea);

            // Minor delay before user can guess again
            setTimeout(() => {
                blankSpaces.forEach(blank => {
                    blank.textContent = '_____';
                    blank.style.color = 'var(--clr-text-secondary)';
                    blank.style.borderColor = 'var(--clr-text-secondary)';
                    blank.style.textDecoration = 'none';
                });
            }, 800);
        }
    }

    function endTraining() {
        clearInterval(timerInterval);
        const container = document.getElementById('question-container');
        // Final score is simply the net result stored in currentStreak
        const pointsEarned = currentStreak;

        // Fill XP bar to 100% at the very end
        const xpBarFill = document.getElementById('xp-bar-fill');
        if (xpBarFill) {
            xpBarFill.style.width = `100%`;
        }

        // Save progress (if score is > 0)
        if (pointsEarned > 0) {
            ProgressManager.updateScore(currentTenseId, pointsEarned, true);
            // Fire Confetti!
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 150,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#10b981', '#f97316', '#3b82f6'] // Green, Orange, Blue theme colors
                });
            }
        }

        container.innerHTML = `
            <div class="animate-enter">
                <h3 class="jumbo-title">Training Complete!</h3>
                <div class="jumbo-score" style="font-size: 4rem;">${pointsEarned} PTS</div>
                <p style="margin: 2rem 0; color: var(--clr-text-secondary);">Score saved to Progress Tracker.</p>
                <button class="btn-back" style="padding: 1rem 2rem; font-size: 1.2rem;" onclick="app.renderDashboard()">Return to Locker Room</button>
            </div>
        `;
    }

    // --- Utilities and Enhancements ---

    function getTacticsContent(tenseId) {
        if (tenseId === "present_simple") {
            return `
                <p><strong>Present Simple Rules:</strong></p>
                <ul>
                    <li>Routines and habits (e.g., The team <strong>trains</strong> every day).</li>
                    <li>Facts and general truths (e.g., A match <strong>lasts</strong> 90 minutes).</li>
                    <li>Signal words: always, usually, often, sometimes, never, every day.</li>
                    <li><strong>Rule:</strong> Add 's' or 'es' to the verb for he/she/it (The striker <strong>shoots</strong>).</li>
                </ul>
            `;
        } else if (tenseId === "present_continuous") {
            return `
                <p><strong>Present Continuous Rules:</strong></p>
                <ul>
                    <li>Actions happening right now (e.g., The striker <strong>is running</strong>).</li>
                    <li>Temporary situations (e.g., He <strong>is playing</strong> defense today).</li>
                    <li>Signal words: now, right now, at the moment, look, listen.</li>
                    <li><strong>Rule:</strong> Form with to be (am/is/are) + verb-ing.</li>
                </ul>
            `;
        } else if (tenseId === "past_simple") {
            return `
                <p><strong>Past Simple Rules:</strong></p>
                <ul>
                    <li>Completed actions in the past (e.g., Our team <strong>won</strong> yesterday).</li>
                    <li>Signal words: yesterday, last week, ago, in 2020.</li>
                    <li><strong>Rule (Regular):</strong> Add -ed to the verb (e.g., trained, scored).</li>
                    <li><strong>Rule (Irregular):</strong> Must be memorized (e.g., go -> went, win -> won).</li>
                </ul>
            `;
        } else if (tenseId === "past_continuous") {
            return `
                <p><strong>Past Continuous Rules:</strong></p>
                <ul>
                    <li>Actions in progress at a specific time in the past (e.g., They <strong>were playing</strong> when it rained).</li>
                    <li>Signal words: while, when, at 8 PM yesterday.</li>
                    <li><strong>Rule:</strong> Form with past of to be (was/were) + verb-ing.</li>
                </ul>
            `;
        } else if (tenseId === "present_perfect") {
            return `
                <p><strong>Present Perfect Rules:</strong></p>
                <ul>
                    <li>Actions connecting the past and present (e.g., She <strong>has won</strong> three medals so far).</li>
                    <li>Life experiences (e.g., <strong>Have</strong> you ever <strong>scored</strong>?).</li>
                    <li>Signal words: ever, never, just, already, yet, so far, recently.</li>
                    <li><strong>Rule:</strong> Form with have/has + past participle (3rd form).</li>
                </ul>
            `;
        } else if (tenseId === "present_perfect_continuous") {
            return `
                <p><strong>Present Perfect Continuous Rules:</strong></p>
                <ul>
                    <li>Actions started in the past and continuing up to now (e.g., He <strong>has been running</strong> for hours).</li>
                    <li>Focus is on the <em>duration</em> of the action.</li>
                    <li>Signal words: for, since, how long, lately, all day.</li>
                    <li><strong>Rule:</strong> Form with have/has + been + verb-ing.</li>
                </ul>
            `;
        } else if (tenseId === "past_perfect") {
            return `
                <p><strong>Past Perfect Rules:</strong></p>
                <ul>
                    <li>An action completed <em>before</em> another action in the past (e.g., The match <strong>had started</strong> when we arrived).</li>
                    <li>Often used with the Past Simple tense.</li>
                    <li>Signal words: before, by the time, already, after.</li>
                    <li><strong>Rule:</strong> Form with had + past participle (3rd form).</li>
                </ul>
            `;
        } else if (tenseId === "past_perfect_continuous") {
            return `
                <p><strong>Past Perfect Continuous Rules:</strong></p>
                <ul>
                    <li>An action continuing up to another point in the past (e.g., He <strong>had been running</strong> before he fell).</li>
                    <li>Focus is on the <em>duration</em> of the past action.</li>
                    <li>Signal words: for, since, how long, all day (when used in a past context).</li>
                    <li><strong>Rule:</strong> Form with had + been + verb-ing.</li>
                </ul>
            `;
        } else if (tenseId === "future_simple") {
            return `
                <p><strong>Future Simple Rules:</strong></p>
                <ul>
                    <li>Predictions about the future, spontaneous decisions, or promises (e.g., We <strong>will win</strong> the match!).</li>
                    <li>Signal words: tomorrow, next week, soon, later.</li>
                    <li><strong>Rule:</strong> Form with will + base verb.</li>
                </ul>
            `;
        } else if (tenseId === "future_continuous") {
            return `
                <p><strong>Future Continuous Rules:</strong></p>
                <ul>
                    <li>An action that will be in progress at a specific time in the future (e.g., At 8 PM, I <strong>will be watching</strong> the match).</li>
                    <li>Often used to describe a planned future event or arrangement.</li>
                    <li>Signal words: this time tomorrow, at [time] next week.</li>
                    <li><strong>Rule:</strong> Form with will be + verb-ing.</li>
                </ul>
            `;
        } else if (tenseId === "future_perfect") {
            return `
                <p><strong>Future Perfect Rules:</strong></p>
                <ul>
                    <li>An action that will be completed <em>before</em> a certain time in the future (e.g., By 5 PM, we <strong>will have finished</strong>).</li>
                    <li>Signal words: by the time, by [future date/time].</li>
                    <li><strong>Rule:</strong> Form with will have + past participle (3rd form).</li>
                </ul>
            `;
        } else if (tenseId === "future_perfect_continuous") {
            return `
                <p><strong>Future Perfect Continuous Rules:</strong></p>
                <ul>
                    <li>An action that will continue up until a point in the future (e.g., By next month, she <strong>will have been training</strong> for a year).</li>
                    <li>Focus is on the <em>duration</em> of the future action.</li>
                    <li>Signal words: by [time/date] ... for [duration].</li>
                    <li><strong>Rule:</strong> Form with will have been + verb-ing.</li>
                </ul>
            `;
        }
        return '<p>Theory content not available for this module yet.</p>';
    }

    function startClock() {
        clearInterval(timerInterval);
        const clockDisplay = document.getElementById('shot-clock');
        timerInterval = setInterval(() => {
            secondsRemaining--;
            if (secondsRemaining <= 0) {
                endTraining(); // Time's up
            } else {
                const min = Math.floor(secondsRemaining / 60).toString().padStart(2, '0');
                const sec = (secondsRemaining % 60).toString().padStart(2, '0');
                clockDisplay.textContent = `${min}:${sec}`;
                if (secondsRemaining <= 10) clockDisplay.style.color = 'var(--clr-neon-red)';
            }
        }, 1000);
    }

    function toggleTactics() {
        const board = document.getElementById('tactics-board');
        board.classList.toggle('collapsed');
        const icon = board.querySelector('.toggle-icon');
        icon.textContent = board.classList.contains('collapsed') ? '▼' : '▲';
    }

    function spawnFloatingScore(text, container) {
        const floater = document.createElement('div');
        floater.className = 'floating-score';
        floater.textContent = text;

        // Position roughly in center
        floater.style.left = '50%';
        floater.style.top = '40%';
        floater.style.transform = 'translate(-50%, -50%)';

        container.appendChild(floater);
        setTimeout(() => floater.remove(), 1000);
    }

    // Global application object
    window.app = {
        renderDashboard: renderDashboard,
        startTraining: function (tenseId, isUnlocked) {
            if (!isUnlocked) {
                alert("This module is locked. Complete previous modules to unlock!");
                return;
            }
            renderTrainingGround(tenseId);
        },
        checkAnswer: checkAnswer,
        checkFillGapAnswer: checkFillGapAnswer,
        startClock: startClock,
        toggleTactics: toggleTactics,
        spawnFloatingScore: spawnFloatingScore
    };

    // Initialize default view
    app.renderDashboard();
});
