// ========================================================
// LOLO'S WEBSITE — PERSONAL SETTINGS
// ========================================================
const HER_NAME = "MY BUBBLES🤏";
const COUNTDOWN_TITLE = "Counting down to another year and another celebration with you ♡";
const SPECIAL_DATE = "2027-12-25T00:00:00+02:00"; // 12:00 AM (Midnight) Egypt Time (UTC+2)

// Personalize these questions with real memories and inside jokes.
// "correct" must match one of the answers exactly.
const QUIZ = [
  {
    question: "When was the day we held hands?",
    answers: ["11/10", "10/10", "9/10"],
    correct: "10/10",
    message: "Eh el shataraa dyy ♡♡"
  },
  {
    question: "Eh hoa aktr wa2t bnb2a m7tagen b3d feeh?",
    answers: ["Lma bnshof tt m3 b3d", "Lma bnb2a bara", "Lma bnb2a met5an2en"],
    correct: "Lma bnb2a met5an2en",
    message: "Kda kda bab2a m7tagek tol el wa2t 7ata lw eh 💗"
  },
  {
    question: "Which day we added back each other on snap ?",
    answers: ["5/3", "6/3", "7/3"],
    correct: "5/3",
    message: "There's still so much more of our story to write 💗💗"
  }
];

// ========================================================
// WEBSITE LOGIC — no need to change below this line
// ========================================================
document.title = `For ${HER_NAME} ♡`;
document.getElementById("herName").textContent = HER_NAME;
document.getElementById("footerName").textContent = `Made for ${HER_NAME} ♡`;
document.getElementById("countdownLabel").textContent = COUNTDOWN_TITLE;

document.getElementById("openLetter").addEventListener("click", () => {
  const letter = document.getElementById("letterText");
  const isOpen = letter.classList.toggle("show");
  document.getElementById("openLetter").textContent = isOpen ? "Close your letter" : "دوسيني هنا تاني";
  document.getElementById("letterTeaser").style.display = isOpen ? "none" : "block";
});

let quizIndex = 0;
function renderQuestion() {
  const q = QUIZ[quizIndex];
  document.getElementById("quizProgress").textContent = `QUESTION ${quizIndex + 1} OF ${QUIZ.length}`;
  document.getElementById("question").textContent = q.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("nextQuestion").style.display = "none";
  const answers = document.getElementById("answers");
  answers.innerHTML = "";
  q.answers.forEach(answer => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => {
      if (answer === q.correct) {
        [...answers.children].forEach(b => b.disabled = true);
        document.getElementById("feedback").textContent = q.message;
        document.getElementById("nextQuestion").style.display = "inline-block";
      } else {
        button.disabled = true;
        document.getElementById("feedback").textContent = "8ALATT!!! ETFDLY FAKARY TANYY!! ";
        document.getElementById("nextQuestion").style.display = "none";
      }
    });
    answers.appendChild(button);
  });
}

document.getElementById("nextQuestion").addEventListener("click", () => {
  quizIndex++;
  if (quizIndex >= QUIZ.length) {
    document.getElementById("quizProgress").textContent = "QUIZ COMPLETE ♡";
    document.getElementById("question").textContent = "SHATOORAA LOLOO";
    document.getElementById("answers").innerHTML = "";
    document.getElementById("feedback").textContent = "Your prize: wala 7aga 3shan el mfrod tkony 3arfahom asln";
    document.getElementById("nextQuestion").style.display = "none";
  } else renderQuestion();
});
renderQuestion();

// ========================================================
// INNER SITE COUNTDOWN (DEC 25, 2027 - 12:00 AM EGYPT TIME)
// ========================================================
const target = new Date(SPECIAL_DATE).getTime();

function updateCountdown() {
  const distance = target - Date.now();
  if (Number.isNaN(target)) {
    document.getElementById("countdownLabel").textContent = "Please set a valid date in script.js.";
    return;
  }

  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "0";
    });
    document.getElementById("countdownLabel").textContent = "Our special day is here! ♡";
    return;
  }

  const d = Math.floor(distance / 86400000);
  const h = Math.floor((distance % 86400000) / 3600000);
  const m = Math.floor((distance % 3600000) / 60000);
  const s = Math.floor((distance % 60000) / 1000);

  document.getElementById("days").textContent = d;
  document.getElementById("hours").textContent = h;
  document.getElementById("minutes").textContent = m;
  document.getElementById("seconds").textContent = s;
}

updateCountdown();
setInterval(updateCountdown, 1000);
