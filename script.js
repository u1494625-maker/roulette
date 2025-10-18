class VideoRouletteGame {
    constructor() {
        this.balance = 1000;
        this.currentBets = new Map();
        this.selectedChipValue = 10;
        this.isSpinning = false;
        this.history = [];
        
        // Roulette wheel configuration
        this.numbers = [
            0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5,
            24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
        ];
        
        this.redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
        this.blackNumbers = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];
        
        this.init();
    }
    
    init() {
        this.createBettingBoard();
        this.createRouletteWheel();
        this.bindEvents();
        this.updateDisplay();
    }
    
    createBettingBoard() {
        const bettingGrid = document.querySelector('.betting-grid');
        bettingGrid.innerHTML = '';
        
        // Add zero
        const zeroElement = document.createElement('div');
        zeroElement.className = 'number zero';
        zeroElement.dataset.number = '0';
        zeroElement.textContent = '0';
        bettingGrid.appendChild(zeroElement);
        
        // Add numbers 1-36 in roulette order
        for (let i = 1; i <= 36; i++) {
            const numberElement = document.createElement('div');
            numberElement.className = `number ${this.getNumberColor(i)}`;
            numberElement.dataset.number = i.toString();
            numberElement.textContent = i.toString();
            bettingGrid.appendChild(numberElement);
        }
        
        // Add outside bets
        const outsideBets = [
            { class: 'red-bet', bet: 'red', text: 'RED' },
            { class: 'black-bet', bet: 'black', text: 'BLACK' },
            { class: 'even-bet', bet: 'even', text: 'EVEN' },
            { class: 'odd-bet', bet: 'odd', text: 'ODD' },
            { class: 'low-bet', bet: '1-18', text: '1-18' },
            { class: 'high-bet', bet: '19-36', text: '19-36' }
        ];
        
        outsideBets.forEach(bet => {
            const betElement = document.createElement('div');
            betElement.className = `outside-bet ${bet.class}`;
            betElement.dataset.bet = bet.bet;
            betElement.textContent = bet.text;
            bettingGrid.appendChild(betElement);
        });
    }
    
    createRouletteWheel() {
        const wheelNumbers = document.querySelector('.wheel-numbers');
        wheelNumbers.innerHTML = '';
        
        this.numbers.forEach((number, index) => {
            const angle = (360 / this.numbers.length) * index;
            const numberElement = document.createElement('div');
            numberElement.className = `wheel-number ${this.getNumberColor(number)}`;
            numberElement.style.transform = `rotate(${angle}deg) translateY(-120px)`;
            numberElement.textContent = number;
            wheelNumbers.appendChild(numberElement);
        });
    }
    
    bindEvents() {
        // Chip selection
        document.querySelectorAll('.chip').forEach(chip => {
            chip.addEventListener('click', (e) => this.selectChip(e));
        });
        
        // Betting
        document.querySelectorAll('.number, .outside-bet').forEach(bet => {
            bet.addEventListener('click', (e) => this.placeBet(e));
        });
        
        // Spin button
        document.getElementById('spin-button').addEventListener('click', () => this.spin());
        
        // Clear bets
        document.getElementById('clear-bets').addEventListener('click', () => this.clearBets());
    }
    
    selectChip(event) {
        document.querySelectorAll('.chip').forEach(chip => chip.classList.remove('selected'));
        event.target.classList.add('selected');
        this.selectedChipValue = parseInt(event.target.dataset.value);
    }
    
    placeBet(event) {
        if (this.isSpinning) return;
        
        const betElement = event.target;
        const betValue = betElement.dataset.number || betElement.dataset.bet;
        
        if (this.balance < this.selectedChipValue) {
            this.showMessage('Insufficient balance!', 'error');
            return;
        }
        
        // Add bet
        const currentBet = this.currentBets.get(betValue) || 0;
        this.currentBets.set(betValue, currentBet + this.selectedChipValue);
        
        // Update balance
        this.balance -= this.selectedChipValue;
        
        // Visual feedback
        this.addChipToBet(betElement, currentBet + this.selectedChipValue);
        this.updateDisplay();
        
        // Sound effect (if audio is available)
        this.playSound('chip-place');
    }
    
    addChipToBet(betElement, totalBet) {
        // Remove existing chip
        const existingChip = betElement.querySelector('.bet-chip');
        if (existingChip) {
            existingChip.remove();
        }
        
        // Add new chip with total
        const chipElement = document.createElement('div');
        chipElement.className = 'bet-chip chip-drop';
        chipElement.textContent = `$${totalBet}`;
        betElement.appendChild(chipElement);
    }
    
    clearBets() {
        if (this.isSpinning) return;
        
        // Return money to balance
        let totalBets = 0;
        this.currentBets.forEach(bet => totalBets += bet);
        this.balance += totalBets;
        
        // Clear bets
        this.currentBets.clear();
        
        // Remove visual chips
        document.querySelectorAll('.bet-chip').forEach(chip => chip.remove());
        
        this.updateDisplay();
    }
    
    async spin() {
        if (this.isSpinning || this.currentBets.size === 0) return;
        
        this.isSpinning = true;
        document.getElementById('spin-button').disabled = true;
        
        // Play spin sound
        this.playSound('spin');
        
        // Generate winning number
        const winningNumber = this.numbers[Math.floor(Math.random() * this.numbers.length)];
        
        // Calculate spin rotation
        const winningIndex = this.numbers.indexOf(winningNumber);
        const baseRotation = 1800; // 5 full rotations
        const numberAngle = 360 / this.numbers.length;
        const targetAngle = baseRotation + (winningIndex * numberAngle);
        
        // Spin the wheel
        const wheel = document.getElementById('roulette-wheel');
        wheel.style.transform = `rotate(${targetAngle}deg)`;
        wheel.classList.add('spinning');
        
        // Wait for spin to complete
        await this.sleep(4000);
        
        // Process results
        this.processResults(winningNumber);
        
        // Reset for next spin
        wheel.classList.remove('spinning');
        this.isSpinning = false;
        document.getElementById('spin-button').disabled = false;
    }
    
    processResults(winningNumber) {
        // Add to history
        this.history.unshift(winningNumber);
        if (this.history.length > 10) {
            this.history.pop();
        }
        
        // Calculate winnings
        let totalWinnings = 0;
        const winningBets = [];
        
        this.currentBets.forEach((betAmount, betType) => {
            const payout = this.calculatePayout(winningNumber, betType, betAmount);
            if (payout > 0) {
                totalWinnings += payout;
                winningBets.push({ betType, betAmount, payout });
            }
        });
        
        // Update balance
        this.balance += totalWinnings;
        
        // Show results
        this.showResults(winningNumber, totalWinnings, winningBets);
        
        // Clear current bets
        this.currentBets.clear();
        document.querySelectorAll('.bet-chip').forEach(chip => chip.remove());
        
        // Update display
        this.updateDisplay();
        this.updateHistory();
    }
    
    calculatePayout(winningNumber, betType, betAmount) {
        // Straight up number bet
        if (betType === winningNumber.toString()) {
            return betAmount * 36; // 35:1 + original bet
        }
        
        // Outside bets
        if (betType === 'red' && this.redNumbers.includes(winningNumber)) {
            return betAmount * 2; // 1:1 + original bet
        }
        
        if (betType === 'black' && this.blackNumbers.includes(winningNumber)) {
            return betAmount * 2;
        }
        
        if (betType === 'even' && winningNumber !== 0 && winningNumber % 2 === 0) {
            return betAmount * 2;
        }
        
        if (betType === 'odd' && winningNumber % 2 === 1) {
            return betAmount * 2;
        }
        
        if (betType === '1-18' && winningNumber >= 1 && winningNumber <= 18) {
            return betAmount * 2;
        }
        
        if (betType === '19-36' && winningNumber >= 19 && winningNumber <= 36) {
            return betAmount * 2;
        }
        
        return 0; // No win
    }
    
    showResults(winningNumber, totalWinnings, winningBets) {
        // Highlight winning number
        const winningElement = document.querySelector(`[data-number="${winningNumber}"]`);
        if (winningElement) {
            winningElement.classList.add('winner');
            setTimeout(() => winningElement.classList.remove('winner'), 2000);
        }
        
        // Show message
        if (totalWinnings > 0) {
            this.showMessage(`Winner! Number ${winningNumber} - You won $${totalWinnings}!`, 'success');
            this.playSound('win');
        } else {
            this.showMessage(`Number ${winningNumber} - Better luck next time!`, 'info');
        }
    }
    
    showMessage(text, type = 'info') {
        // Create message element
        const message = document.createElement('div');
        message.className = `game-message ${type}`;
        message.textContent = text;
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 20px 40px;
            border-radius: 10px;
            border: 2px solid #d4af37;
            font-size: 1.2rem;
            font-weight: bold;
            z-index: 1000;
            animation: fadeInOut 3s ease-in-out;
        `;
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInOut {
                0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                20%, 80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.remove();
            style.remove();
        }, 3000);
    }
    
    updateDisplay() {
        document.getElementById('player-balance').textContent = this.balance;
        
        let totalBet = 0;
        this.currentBets.forEach(bet => totalBet += bet);
        document.getElementById('total-bet').textContent = totalBet;
    }
    
    updateHistory() {
        const historyContainer = document.getElementById('history-numbers');
        historyContainer.innerHTML = '';
        
        this.history.forEach(number => {
            const numberElement = document.createElement('div');
            numberElement.className = `history-number ${this.getNumberColor(number)}`;
            numberElement.textContent = number;
            historyContainer.appendChild(numberElement);
        });
    }
    
    getNumberColor(number) {
        if (number === 0) return 'green';
        return this.redNumbers.includes(number) ? 'red' : 'black';
    }
    
    playSound(soundType) {
        const audio = document.getElementById(`${soundType}-sound`);
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log('Audio play failed:', e));
        }
    }
    
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new VideoRouletteGame();
});

// Handle video background
document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('background-video');
    
    // Fallback if video doesn't load
    video.addEventListener('error', () => {
        document.querySelector('.video-background').style.background = 
            'linear-gradient(135deg, #0a0a0a 0%, #1a0a0a 50%, #0a0a0a 100%)';
    });
    
    // Auto-play video (muted for browser compatibility)
    video.play().catch(e => {
        console.log('Video autoplay failed:', e);
        // Set a static background instead
        document.querySelector('.video-background').style.background = 
            'linear-gradient(135deg, #0a0a0a 0%, #1a0a0a 50%, #0a0a0a 100%)';
    });
});