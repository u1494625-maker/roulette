# Video Roulette Game

A modern, interactive video roulette game built with HTML5, CSS3, and JavaScript featuring an animated roulette wheel, betting interface, and immersive casino atmosphere.

## Features

- **Animated Roulette Wheel**: Realistic spinning animation with accurate physics
- **Video Background**: Immersive casino atmosphere (placeholder video included)
- **Interactive Betting Board**: Click to place bets on numbers and outside bets
- **Multiple Chip Values**: $1, $5, $10, $25, $100 betting chips
- **Real-time Balance**: Track your winnings and losses
- **Game History**: View the last 10 winning numbers
- **Sound Effects**: Audio feedback for spins and wins (placeholder audio files)
- **Responsive Design**: Works on desktop and mobile devices
- **Authentic Payouts**: Standard roulette payout ratios (35:1 for numbers, 1:1 for outside bets)

## How to Play

1. **Select Chip Value**: Click on a chip denomination ($1, $5, $10, $25, $100)
2. **Place Bets**: Click on numbers (0-36) or outside bets (Red/Black, Even/Odd, 1-18/19-36)
3. **Spin the Wheel**: Click the "SPIN" button to start the roulette wheel
4. **Watch Results**: The wheel will spin and land on a winning number
5. **Collect Winnings**: Any winning bets will be automatically added to your balance

## Betting Options

### Inside Bets
- **Straight Up**: Bet on a single number (0-36) - Pays 35:1

### Outside Bets
- **Red/Black**: Bet on red or black numbers - Pays 1:1
- **Even/Odd**: Bet on even or odd numbers - Pays 1:1
- **1-18/19-36**: Bet on low or high numbers - Pays 1:1

## Installation

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. Start playing immediately - no additional setup required!

## File Structure

```
roulette/
├── index.html          # Main game HTML
├── styles.css          # Game styling and animations
├── script.js           # Game logic and interactions
├── assets/             # Media files directory
│   ├── casino-background.mp4    # Background video (placeholder)
│   ├── roulette-spin.mp3        # Spin sound effect (placeholder)
│   └── win-sound.mp3            # Win sound effect (placeholder)
└── README.md           # This file
```

## Media Assets

The game includes placeholders for media assets. To enhance the experience:

1. **Background Video** (`assets/casino-background.mp4`): Replace with a casino ambiance video
2. **Spin Sound** (`assets/roulette-spin.mp3`): Replace with roulette wheel spinning sound
3. **Win Sound** (`assets/win-sound.mp3`): Replace with celebration/win sound effect

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Technical Features

- Pure JavaScript (no dependencies)
- CSS3 animations and transitions
- HTML5 audio and video
- Responsive CSS Grid and Flexbox layout
- LocalStorage for potential future save functionality

## Customization

The game is easily customizable:

- **Starting Balance**: Modify the `balance` property in the `VideoRouletteGame` constructor
- **Chip Values**: Update the chip values in the HTML and corresponding JavaScript
- **Wheel Numbers**: The `numbers` array contains the roulette wheel layout
- **Colors and Styling**: All visual elements can be customized in `styles.css`

## Future Enhancements

- [ ] Save game state to localStorage
- [ ] Additional bet types (dozens, columns, corners)
- [ ] Statistics and analytics
- [ ] Multi-language support
- [ ] Tournament mode
- [ ] Progressive jackpot feature

## License

This project is open source and available under the MIT License.

## Credits

Created with modern web technologies for an authentic casino roulette experience.