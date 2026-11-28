
const questions = {
  easy: [
    {
      q: "Who built the ark?",
      a: ["Moses", "Noah", "David", "Peter"],
      correct: 1
    },
    {
      q: "Who was swallowed by a big fish?",
      a: ["Jonah", "Joseph", "Paul", "Abraham"],
      correct: 0
    },
    {
      q: "Who defeated Goliath?",
      a: ["Solomon", "David", "Samson", "Joshua"],
      correct: 1
    },
    {
      q: "Where was Jesus born?",
      a: ["Jerusalem", "Nazareth", "Bethlehem", "Egypt"],
      correct: 2
    },
    {
      q: "How many disciples did Jesus choose?",
      a: ["10", "12", "7", "15"],
      correct: 1
    },
    {
      q: "Who was the mother of Jesus?",
      a: ["Martha", "Ruth", "Mary", "Esther"],
      correct: 2
    },
    {
      q: "Who led the Israelites out of Egypt?",
      a: ["Moses", "Aaron", "David", "Isaac"],
      correct: 0
    },
    {
      q: "What did God create on the first day?",
      a: ["Animals", "Light", "Humans", "Trees"],
      correct: 1
    },
    {
      q: "Who was thrown into the lions' den?",
      a: ["Joseph", "Daniel", "Peter", "Elijah"],
      correct: 1
    },
    {
      q: "What is the first book of the Bible?",
      a: ["Exodus", "Psalms", "Genesis", "Matthew"],
      correct: 2
    }
  ],

  medium: [
    {
      q: "Who interpreted Pharaoh's dreams?",
      a: ["Joseph", "Moses", "Aaron", "Daniel"],
      correct: 0
    },
    {
      q: "Who was the wisest king of Israel?",
      a: ["Saul", "David", "Solomon", "Hezekiah"],
      correct: 2
    },
    {
      q: "Who climbed a tree to see Jesus?",
      a: ["Zacchaeus", "Thomas", "John", "Andrew"],
      correct: 0
    },
    {
      q: "Who denied Jesus three times?",
      a: ["Judas", "Peter", "James", "Philip"],
      correct: 1
    },
    {
      q: "What was Paul's name before his conversion?",
      a: ["Simon", "Saul", "Stephen", "Silas"],
      correct: 1
    },
    {
      q: "Who was the first woman?",
      a: ["Sarah", "Eve", "Mary", "Rebekah"],
      correct: 1
    },
    {
      q: "Which sea did Moses cross?",
      a: ["Dead Sea", "Red Sea", "Galilee", "Mediterranean"],
      correct: 1
    },
    {
      q: "Who was known for great strength?",
      a: ["Samson", "Gideon", "Samuel", "Isaiah"],
      correct: 0
    },
    {
      q: "Which disciple was a tax collector?",
      a: ["Matthew", "John", "Peter", "Thomas"],
      correct: 0
    },
    {
      q: "On which day did Jesus rise?",
      a: ["First day", "Second day", "Third day", "Seventh day"],
      correct: 2
    }
  ],

  hard: [
    {
      q: "Who was the mother of Samuel?",
      a: ["Hannah", "Deborah", "Naomi", "Leah"],
      correct: 0
    },
    {
      q: "Which prophet challenged the prophets of Baal?",
      a: ["Elisha", "Elijah", "Isaiah", "Jeremiah"],
      correct: 1
    },
    {
      q: "Who was the father of John the Baptist?",
      a: ["Zechariah", "Joseph", "Simeon", "Herod"],
      correct: 0
    },
    {
      q: "Which woman became queen and saved her people?",
      a: ["Ruth", "Esther", "Miriam", "Martha"],
      correct: 1
    },
    {
      q: "Who replaced Judas among the twelve apostles?",
      a: ["Barnabas", "Matthias", "Silas", "Stephen"],
      correct: 1
    },
    {
      q: "Which book comes after Jude?",
      a: ["Hebrews", "Revelation", "Acts", "Romans"],
      correct: 1
    },
    {
      q: "Who was the father of Isaac?",
      a: ["Jacob", "Abraham", "Noah", "Lot"],
      correct: 1
    },
    {
      q: "On which island was John when he received Revelation?",
      a: ["Crete", "Cyprus", "Patmos", "Malta"],
      correct: 2
    },
    {
      q: "Who was Moses' brother?",
      a: ["Aaron", "Joshua", "Caleb", "Esau"],
      correct: 0
    },
    {
      q: "Which judge defeated the Midianites with 300 men?",
      a: ["Samson", "Gideon", "Ehud", "Jephthah"],
      correct: 1
    }
  ]
};

let player = "";
let currentQuestions = [];
let current = 0;
let score = 0;
let timer;
let timeLeft = 20;
let answered = false;

function startGame() {
  player = document.getElementById("player").value.trim();

  if (!player) {
    alert("Please enter your name!");
    return;
  }

  const level = document.getElementById("level").value;
  currentQuestions = [...questions[level]];

  current = 0;
  score = 0;

  document.getElementById("welcome").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  showQuestion();
}

function showQuestion() {
  answered = false;

  const q = currentQuestions[current];

  document.getElementById("questionNumber").textContent =
    `Question ${current + 1}/10`;

  document.getElementById("score").textContent =
    `Score: ${score}`;

  document.getElementById("question").textContent = q.q;

  document.getElementById("progressBar").style.width =
    `${(current / currentQuestions.length) * 100}%`;

  document.getElementById("feedback").textContent = "";

  const answers = document.getElementById("answers");
  answers.innerHTML = "";

  document.getElementById("nextBtn").disabled = true;

  q.a.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;
    button.className = "answer-btn";

    button.onclick = () => checkAnswer(index, button);

    answers.appendChild(button);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timer);
  timeLeft = 20;

  document.getElementById("timer").textContent =
    `⏱ ${timeLeft}`;

  timer = setInterval(() => {
    timeLeft--;

    document.getElementById("timer").textContent =
      `⏱ ${timeLeft}`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      checkAnswer(-1, null);
    }
  }, 1000);
}

function checkAnswer(index, selectedButton) {
  if (answered) return;

  answered = true;
  clearInterval(timer);

  const q = currentQuestions[current];
  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach(button => button.disabled = true);

  if (index === q.correct) {
    score++;
    selectedButton.classList.add("correct");

    document.getElementById("feedback").textContent =
      "🎉 Correct! Excellent work!";
  } else {
    if (selectedButton) {
      selectedButton.classList.add("wrong");
    }

    buttons[q.correct].classList.add("correct");

    document.getElementById("feedback").textContent =
      index === -1
        ? "⏰ Time is up! The correct answer is highlighted."
        : "❌ Not quite! The correct answer is highlighted.";
  }

  document.getElementById("score").textContent =
    `Score: ${score}`;

  document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {
  if (!answered) return;

  current++;

  if (current < currentQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  clearInterval(timer);

  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("greeting").textContent =
    `Well done, ${player}! 🌟`;

  document.getElementById("finalScore").textContent =
    `Your score: ${score}/10`;

  let message = "";

  if (score === 10) {
    message = "🏆 Perfect score! Bible Champion!";
  } else if (score >= 7) {
    message = "🌟 Amazing! You know your Bible well!";
  } else if (score >= 5) {
    message = "👏 Good effort! Keep learning!";
  } else {
    message = "💪 Keep practicing! You can do it!";
  }

  document.getElementById("message").textContent = message;
}
