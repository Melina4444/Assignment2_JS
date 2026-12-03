// Handles the closing of the initial popup window
const startGameButton = document.querySelector(".start-game-button")
startGameButton.addEventListener("click", (event) =>{

    event.currentTarget.parentNode.style.display = 'none'
})

const divHide = document.querySelector(".win") 
function handleHide() {
    divHide.style.display = 'none'
}
function handleShow() {
    divHide.style.display = 'flex'
}
handleHide()

// Word selection
let targetWord = words[Math.floor(Math.random() * words.length)];
let matchingLetters = []
let invalidLetters
let validLetters
let currentGuess = ""
let guesses = []
let attemptsLeft = 6

console.log(targetWord)


const attemptDisplay = document.getElementById("attempt-display")

const attemptCount = (attempts) => {
const p = document.createElement("p")
p.textContent = attempts

attemptDisplay.append(p)
}

// KEYBOARD FUNCTIONALITY
const rows = document.querySelectorAll(".row")
const keys = document.querySelectorAll(".key")

let currentRow = 0
let currentLetter = 0


//    GAME LOOP 

    // TYPE IN LETTER
    function addLetter(letter) { 
        if (currentRow >= 6 || currentLetter >= 5) {
            return
        }
        rows[currentRow].children[currentLetter].textContent = letter
        currentLetter++
        currentGuess += letter.toLowerCase()
    }

     // REMOVE LETTER 
     function removeLetter () {
        if(currentRow >= 6 || currentLetter === 0) {
            return;
        }
        currentLetter--;
        currentGuess = currentGuess.slice(0, -1)
        rows[currentRow].children[currentLetter].textContent = ""
     }

     // SUBMIT WORD

     function submitWord () {
        if (currentLetter !== 5) {
            console.log("Five letters needed")
            return
        }
        if (!validWords.includes(currentGuess)) {
            console.log("Not a valid word")
            return
        }
        attemptsLeft--
        attemptDisplay.textContent = attemptsLeft
        console.log(`Attempts left: ${attemptsLeft}`)


     const letterTiles = Array.from(rows[currentRow].children)
     matchingLetters = 0
    for (let i = 0; i < targetWord.length; i ++) {
        console.log(targetWord[i], currentGuess[i])

    if(currentGuess[i] === targetWord[i]) { // ADD TILE CHECK
        matchingLetters++
        letterTiles[i].classList.add("green")
        console.log("matching letters", matchingLetters)
    }  else if (targetWord.includes(currentGuess[i])) {
        letterTiles[i].classList.add("yellow")
    } else {
        letterTiles[i].classList.add("grey")
    }
    
} 
    letterTiles.forEach((tile, index) => {
    tile.style.animationDelay = `${index * 0.2}s`;
    tile.classList.add("rotate");
});


    for (let i = 0; i > currentRow; i++) {
        if( currentRow > 1) {
            currentGuess++
        }
    }

         guesses.push(currentGuess)

if (currentGuess === targetWord && currentRow <= 6) {

        setTimeout (() => {
                    console.log("You Win!", guesses) 

       handleShow()
        }, 2000) 
        

        if (currentRow >= 6 && currentGuess !== targetWord) {
        alert("Game over")
    }  
         

        // const lastGuess = guesses.pop()

const newParagraph = () => {
    const guessContainer = document.querySelector(".guesses");
    const p = document.createElement("p")
    const attemptsP = document.createElement("p")

    // All guesses except the last one
    const yellowText = document.createElement("span")
    yellowText.textContent = ` ${guesses.slice(0, -1).join(", ")}  `
    yellowText.classList.add("yellow-guess")

    const andText = document.createElement ("span")
    if (guesses.length >= 1) {
    andText.textContent = " and "
    }
    // The last guess
    const greenText = document.createElement ("span")
    greenText.textContent = `${guesses[guesses.length - 1]}.`
    greenText.classList.add("green-guess");

    if (guesses.length === 1) {
            p.textContent = "You guessed the word with only one attempt! The word was: "    
    } else {
    p.textContent = "You guessed the words"    
    }
    p.append(yellowText, andText, greenText)
    // Number of attempts
    attemptsP.textContent = `It took you ${guesses.length} attempts.`;

    guessContainer.append(p, attemptsP);
};

    newParagraph()

        document.getElementById("restart").addEventListener("click", (event) =>{
            location.reload()
        })
    }
        console.log("Submitted guess:", currentGuess)
        console.log("All guesses:", guesses)
        console.log(" Current row:",  currentRow)
        currentGuess = ""
        currentRow++
        currentLetter = 0

}

     
 // ON-SCREEN KEYBOARD   

keys.forEach(key => {

    key.addEventListener("click", () => {
        const value = key.textContent.trim()

        if (value === "ENTER") {
            submitWord()
        } else if (value === "⌫" ){
            removeLetter()
        } else {
            addLetter(value)
        }
    })
})

// PHYsICAL KEYBOARD

document.addEventListener("keydown", (event) => {
    const key = event.key.toUpperCase()

    if(event.repeat) {
        return
    }

    if (/^[A-Z]$/.test(key)) {
        addLetter(key);
    } else if (event.key === "Backspace") {
        removeLetter();
    } else if (event.key === "Enter") {
        submitWord()

    }
})




// 1. Generate a random word DONE
// 2. Let the user start guessing in the boxes, keyboard should be interactive
//  Return the valid letters as yellow, correct letters as green and
//  grey out the wrong letters in the grid and keyboard
// 3.  repeat 2 until either all letters are green OR the user has reached 6 guesses
// 4. Send an alert with the correct word and a "You won" message
// 5. Send a prompt asking the user if they want to play again with a new word.


// 2. WHen word is submitted, check word against the current stored word.
// Store and save the correct letters and change the corresponding boxes
//  to the right colors