 class Game {
        constructor() {
            this.board = ['', '', '', '', '', '', '', '', ''];
            this.currentPlayer = 'X';
            this.isGameActive = true;
            this.messageElement = document.getElementById('message');
            this.render();
        }

        render() {
            const gameElement = document.getElementById('game');
            gameElement.innerHTML = '';
            this.board.forEach((cell, index) => {
                const cellElement = document.createElement('div');
                cellElement.className = 'cell';
                cellElement.innerText = cell;
                cellElement.addEventListener('click', () => this.handleCellClick(index));
                gameElement.appendChild(cellElement);
            });
            this.updateMessage();
        }

        handleCellClick(index) {
            if (!this.isGameActive || this.board[index]) return;
            this.board[index] = this.currentPlayer;
            this.checkWinner();
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.render();
        }

        checkWinner() {
            const winningCombinations = [
                [0, 1, 2],
                [3, 4, 5],
                [6, 7, 8],
                [0, 3, 6],
                [1, 4, 7],
                [2, 5, 8],
                [0, 4, 8],
                [2, 4, 6]
            ];

            for (const combination of winningCombinations) {
                const [a, b, c] = combination;
                if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                    this.isGameActive = false;
                    this.messageElement.innerText = `Игрок ${this.board[a]} выиграл!`;
                    document.getElementById('reset').style.display = 'block';
                    return;
                }
            }

            if (this.board.every(cell => cell)) {
                this.isGameActive = false;
                this.messageElement.innerText = 'Игра закончилась вничью!';
                document.getElementById('reset').style.display = 'block';
            }
        }

        updateMessage() {
            if (this.isGameActive) {
                this.messageElement.innerText = `Ход игрока: ${this.currentPlayer}`;
            }
        }

        resetGame() {
            this.board = ['', '', '', '', '', '', '', '', ''];
            this.currentPlayer = 'X';
            this.isGameActive = true;
            this.messageElement.innerText = '';
            document.getElementById('reset').style.display = 'none';
            this.render();
        }
    }

    const game = new Game();

    document.getElementById('reset').addEventListener('click', () => game.resetGame());