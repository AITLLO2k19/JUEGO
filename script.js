const questionBank = [
    {
        question: "What is the opposite of 'hot'?",
        options: ["Cold", "Warm", "Cool", "Mild"],
        correct: 0
    },
    {
        question: "Which animal says 'meow'?",
        options: ["Dog", "Cat", "Bird", "Fish"],
        correct: 1
    },
    {
        question: "What color do you get when you mix red and yellow?",
        options: ["Purple", "Green", "Orange", "Blue"],
        correct: 2
    },
    {
        question: "How many days are there in a week?",
        options: ["Six", "Seven", "Eight", "Five"],
        correct: 1
    },
    {
        question: "What do we use to write?",
        options: ["Fork", "Spoon", "Pen", "Plate"],
        correct: 2
    },
    {
        question: "Which meal do we eat in the morning?",
        options: ["Lunch", "Dinner", "Breakfast", "Snack"],
        correct: 2
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        correct: 2
    },
    {
        question: "How do you say 'hello' in a formal way?",
        options: ["Hi", "Hey", "Good morning", "What's up"],
        correct: 2
    },
    {
        question: "What is 2 + 2?",
        options: ["Three", "Four", "Five", "Six"],
        correct: 1
    },
    {
        question: "Which season comes after winter?",
        options: ["Summer", "Spring", "Fall", "Autumn"],
        correct: 1
    },
    {
        question: "What is the opposite of 'big'?",
        options: ["Large", "Small", "Huge", "Tiny"],
        correct: 1
    },
    {
        question: "Which fruit is yellow?",
        options: ["Apple", "Banana", "Orange", "Grape"],
        correct: 1
    },
    {
        question: "How many fingers do you have on one hand?",
        options: ["Four", "Five", "Six", "Three"],
        correct: 1
    },
    {
        question: "What do you drink when you're thirsty?",
        options: ["Food", "Water", "Paper", "Music"],
        correct: 1
    },
    {
        question: "Where do fish live?",
        options: ["Sky", "Water", "Trees", "Houses"],
        correct: 1
    },
    {
        question: "What is the first month of the year?",
        options: ["December", "January", "February", "March"],
        correct: 1
    },
    {
        question: "Which body part do you use to see?",
        options: ["Nose", "Ears", "Eyes", "Mouth"],
        correct: 2
    },
    {
        question: "What is the opposite of 'up'?",
        options: ["Down", "Left", "Right", "Forward"],
        correct: 0
    },
    {
        question: "How do you say goodbye?",
        options: ["Hello", "Good morning", "See you later", "Thank you"],
        correct: 2
    },
    {
        question: "What comes after Monday?",
        options: ["Sunday", "Tuesday", "Wednesday", "Thursday"],
        correct: 1
    },
    {
        question: "Which number comes after 9?",
        options: ["8", "10", "11", "7"],
        correct: 1
    },
    {
        question: "What do you wear on your feet?",
        options: ["Hat", "Gloves", "Shoes", "Shirt"],
        correct: 2
    },
    {
        question: "Which animal is the king of the jungle?",
        options: ["Elephant", "Tiger", "Lion", "Monkey"],
        correct: 2
    },
    {
        question: "What is the opposite of 'fast'?",
        options: ["Quick", "Slow", "Rapid", "Swift"],
        correct: 1
    },
    {
        question: "Where do you sleep?",
        options: ["Kitchen", "Bathroom", "Bedroom", "Garden"],
        correct: 2
    },
    {
        question: "What is 5 + 3?",
        options: ["7", "8", "9", "10"],
        correct: 1
    },
    {
        question: "Which meal do we eat at night?",
        options: ["Breakfast", "Lunch", "Dinner", "Snack"],
        correct: 2
    },
    {
        question: "What color is the sun?",
        options: ["Blue", "Yellow", "Green", "Purple"],
        correct: 1
    },
    {
        question: "How many months are in a year?",
        options: ["10", "12", "11", "13"],
        correct: 1
    },
    {
        question: "What do you use to cut paper?",
        options: ["Spoon", "Scissors", "Fork", "Plate"],
        correct: 1
    },
    {
        question: "Which animal gives us milk?",
        options: ["Dog", "Cat", "Cow", "Bird"],
        correct: 2
    },
    {
        question: "What is the opposite of 'happy'?",
        options: ["Joyful", "Sad", "Excited", "Cheerful"],
        correct: 1
    },
    {
        question: "Where do you cook food?",
        options: ["Bedroom", "Kitchen", "Bathroom", "Living room"],
        correct: 1
    },
    {
        question: "What is 10 - 3?",
        options: ["6", "7", "8", "9"],
        correct: 1
    },
    {
        question: "Which day comes before Sunday?",
        options: ["Monday", "Tuesday", "Saturday", "Friday"],
        correct: 2
    },
    {
        question: "What do you use to listen to music?",
        options: ["Eyes", "Nose", "Ears", "Mouth"],
        correct: 2
    }
];

let questions = [];
let currentQuestion = 0;
let score = 0;
let userAnswers = [];

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionEl = document.getElementById('current-question');
const totalQuestionsEl = document.getElementById('total-questions');
const progressFill = document.getElementById('progress-fill');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const quizSection = document.getElementById('quiz-section');
const resultsSection = document.getElementById('results-section');
const finalScore = document.getElementById('final-score');
const finalMessage = document.getElementById('final-message');
const restartBtn = document.getElementById('restart-btn');

function playLoseSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create a classic "game over" style melody - inspired by retro games
        const notes = [
            { freq: 329.63, duration: 0.5 }, // E4
            { freq: 293.66, duration: 0.5 }, // D4
            { freq: 261.63, duration: 0.5 }, // C4
            { freq: 246.94, duration: 0.8 }, // B3
            { freq: 220.00, duration: 0.4 }, // A3
            { freq: 246.94, duration: 0.4 }, // B3
            { freq: 220.00, duration: 1.2 }, // A3 (extended)
        ];
        
        let currentTime = audioContext.currentTime;
        
        notes.forEach((note, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            // Use square wave for that classic 8-bit sound
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(note.freq, currentTime);
            
            // Create envelope for more authentic sound
            gainNode.gain.setValueAtTime(0, currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3, currentTime + 0.05);
            gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration);
            
            oscillator.start(currentTime);
            oscillator.stop(currentTime + note.duration);
            
            currentTime += note.duration;
        });
        
    } catch (error) {
        console.log('Audio not supported');
    }
}

function playWinSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Classic victory fanfare style
        const notes = [
            { freq: 261.63, duration: 0.15 }, // C4
            { freq: 329.63, duration: 0.15 }, // E4
            { freq: 392.00, duration: 0.15 }, // G4
            { freq: 523.25, duration: 0.4 },  // C5
            { freq: 392.00, duration: 0.15 }, // G4
            { freq: 523.25, duration: 0.6 },  // C5 (longer)
        ];
        
        let currentTime = audioContext.currentTime;
        
        notes.forEach((note, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(note.freq, currentTime);
            
            gainNode.gain.setValueAtTime(0, currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3, currentTime + 0.02);
            gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration);
            
            oscillator.start(currentTime);
            oscillator.stop(currentTime + note.duration);
            
            currentTime += note.duration;
        });
        
    } catch (error) {
        console.log('Audio not supported');
    }
}

function playPerfectSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Epic perfect score fanfare - more elaborate and celebratory
        const notes = [
            { freq: 523.25, duration: 0.2 }, // C5
            { freq: 659.25, duration: 0.2 }, // E5
            { freq: 783.99, duration: 0.2 }, // G5
            { freq: 1046.50, duration: 0.3 }, // C6
            { freq: 783.99, duration: 0.15 }, // G5
            { freq: 1046.50, duration: 0.15 }, // C6
            { freq: 1318.51, duration: 0.4 }, // E6
            { freq: 1046.50, duration: 0.2 }, // C6
            { freq: 1318.51, duration: 0.6 }, // E6 (finale)
            { freq: 1568.00, duration: 0.8 }, // G6 (epic finale)
        ];
        
        let currentTime = audioContext.currentTime;
        
        notes.forEach((note, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(note.freq, currentTime);
            
            gainNode.gain.setValueAtTime(0, currentTime);
            gainNode.gain.linearRampToValueAtTime(0.35, currentTime + 0.02);
            gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration);
            
            oscillator.start(currentTime);
            oscillator.stop(currentTime + note.duration);
            
            currentTime += note.duration * 0.9; // Slightly overlap notes for more epic sound
        });
        
        // Add harmonic layer for perfect score
        setTimeout(() => {
            const harmonyNotes = [
                { freq: 261.63, duration: 0.5 }, // C4 (octave below)
                { freq: 392.00, duration: 0.5 }, // G4
                { freq: 523.25, duration: 1.0 }, // C5 (sustained)
            ];
            
            let harmonyTime = audioContext.currentTime;
            
            harmonyNotes.forEach((note, index) => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.type = 'triangle'; // Different wave for harmony
                oscillator.frequency.setValueAtTime(note.freq, harmonyTime);
                
                gainNode.gain.setValueAtTime(0, harmonyTime);
                gainNode.gain.linearRampToValueAtTime(0.15, harmonyTime + 0.1);
                gainNode.gain.exponentialRampToValueAtTime(0.01, harmonyTime + note.duration);
                
                oscillator.start(harmonyTime);
                oscillator.stop(harmonyTime + note.duration);
                
                harmonyTime += note.duration * 0.3;
            });
        }, 500);
        
    } catch (error) {
        console.log('Audio not supported');
    }
}

function getRandomQuestions() {
    const shuffled = [...questionBank].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 10);
}

function loadQuestion() {
    const question = questions[currentQuestion];
    questionText.textContent = question.question;
    
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option';
        optionEl.textContent = option;
        optionEl.onclick = () => selectOption(index);
        
        if (userAnswers[currentQuestion] === index) {
            optionEl.classList.add('selected');
        }
        
        optionsContainer.appendChild(optionEl);
    });

    updateProgress();
    updateQuestionCounter();
    updateButtons();
}

function selectOption(selectedIndex) {
    userAnswers[currentQuestion] = selectedIndex;
    
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        option.classList.remove('selected');
        if (index === selectedIndex) {
            option.classList.add('selected');
        }
    });
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    progressFill.style.width = progress + '%';
}

function updateQuestionCounter() {
    currentQuestionEl.textContent = currentQuestion + 1;
}

function updateButtons() {
    prevBtn.disabled = currentQuestion === 0;
    
    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = 'Finish Quiz';
    } else {
        nextBtn.textContent = 'Next';
    }
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function showResults() {
    // Calculate final score
    score = userAnswers.filter((answer, index) => 
        answer === questions[index].correct
    ).length;
    
    quizSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');
    
    const percentage = Math.round((score / questions.length) * 100);
    finalScore.textContent = `${score}/${questions.length} (${percentage}%)`;
    
    let message = '';
    if (percentage === 100) {
        message = 'PERFECT SCORE! You are absolutely amazing! 🏆✨';
        playPerfectSound();
    } else if (percentage >= 90) {
        message = 'Excellent! You have great English skills! 🌟';
        playWinSound();
    } else if (percentage >= 70) {
        message = 'Good job! Keep practicing to improve! 👍';
        playWinSound();
    } else if (percentage >= 50) {
        message = 'Not bad! Practice more to get better! 📚';
    } else {
        message = 'Keep studying and try again! You can do it! 💪';
        playLoseSound();
    }
    
    finalMessage.textContent = message;
}

function restartQuiz() {
    questions = getRandomQuestions();
    currentQuestion = 0;
    score = 0;
    userAnswers = new Array(questions.length).fill(-1);
    
    resultsSection.classList.add('hidden');
    quizSection.classList.remove('hidden');
    
    loadQuestion();
}

function initQuiz() {
    questions = getRandomQuestions();
    userAnswers = new Array(questions.length).fill(-1);
    totalQuestionsEl.textContent = questions.length;
    loadQuestion();
}

// Event listeners
nextBtn.onclick = nextQuestion;
prevBtn.onclick = prevQuestion;
restartBtn.onclick = restartQuiz;

// Initialize
initQuiz();