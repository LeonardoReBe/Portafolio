document.addEventListener('DOMContentLoaded', () => {

    const imagePath = '...img/';
    const items = [
        '../img/img1.jpg', '../img/img2.jpg', '../img/img3.jpg', '../img/img4.jpg',
        '../img/img5.jpg', '../img/img6.jpg', '../img/img7.jpg', '../img/img8.jpg'
    ];
    let cardArray = [...items, ...items]; 

    const gameBoard = document.getElementById('game-board');
    const startStopBtn = document.getElementById('startStopBtn');
    const restartBtn = document.getElementById('restartBtn');
    const timerDisplay = document.getElementById('timer');
    const scoreDisplay = document.getElementById('score');

    let flippedCards = []; 
    let matchesFound = 0;
    let timerInterval = null;
    let seconds = 0;
    let isGameRunning = false;
    let lockBoard = false; 

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function createBoard() {
        gameBoard.innerHTML = '';
        matchesFound = 0;
        seconds = 0;
        scoreDisplay.textContent = '0';
        timerDisplay.textContent = '00:00';
        flippedCards = [];
        lockBoard = false;

        shuffle(cardArray);

        cardArray.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.item = item; 


            card.innerHTML = `
                <div class="card-face card-front"></div>
                <div class="card-face card-back">
                    <img src="${imagePath}${item}" alt="Imagen Memorama">
                </div>
            `;

            card.addEventListener('click', flipCard);
            gameBoard.appendChild(card);
        });
    }

    function flipCard(event) {
        if (!isGameRunning || lockBoard || event.currentTarget.classList.contains('flipped')) {
            return;
        }

        const card = event.currentTarget;
        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            lockBoard = true; 
            setTimeout(checkForMatch, 1000); 
        }
    }

    function checkForMatch() {
        const [card1, card2] = flippedCards;

        if (card1.dataset.item === card2.dataset.item) {
            handleMatch(card1, card2);
        } else {
            handleMismatch(card1, card2);
        }

        flippedCards = []; 
        lockBoard = false; 
    }

    function handleMatch(card1, card2) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        
        card1.removeEventListener('click', flipCard);
        card2.removeEventListener('click', flipCard);

        matchesFound++;
        scoreDisplay.textContent = matchesFound;

        if (matchesFound === items.length) {
            stopGame(); 
            setTimeout(() => {
                alert(`¡Ganaste! Tiempo: ${timerDisplay.textContent}`);
            }, 500);
        }
    }

    function handleMismatch(card1, card2) {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
    }
    function toggleStartStop() {
        if (isGameRunning) {
            stopGame();
        } else {
            startGame();
        }
    }

    function startGame() {
        if (matchesFound === items.length) return; 

        isGameRunning = true;
        startStopBtn.textContent = 'Detener';
        
        clearInterval(timerInterval); 
        
        timerInterval = setInterval(updateTimer, 1000);
    }

    function stopGame() {
        isGameRunning = false;
        startStopBtn.textContent = 'Iniciar';
        clearInterval(timerInterval);
    }

    function restartGame() {
        stopGame(); 
        createBoard(); 
    }

    function updateTimer() {
        seconds++;
        
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        const formattedTime = 
            `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
        
        timerDisplay.textContent = formattedTime;
    }

    startStopBtn.addEventListener('click', toggleStartStop);
    restartBtn.addEventListener('click', restartGame);

    createBoard();
});