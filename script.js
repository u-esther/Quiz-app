
const staticQuiz = [
  {
    question: "What is the capital of Rwanda?",
    options: ["Nairobi", "Kigali", "Dar es Salaam", "Kampala"],
    correct: 1
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correct: 1
  }
];

let createdQuiz = [];

function showQuiz() {
  document.getElementById("quiz-section").classList.remove("hidden");
  document.getElementById("create-section").classList.add("hidden");
  loadQuiz(staticQuiz, "quiz-container");
}

function showCreate() {
  document.getElementById("create-section").classList.remove("hidden");
  document.getElementById("quiz-section").classList.add("hidden");
}

function loadQuiz(quizData, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  quizData.forEach((q, index) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p>${index + 1}. ${q.question}</p>
      ${q.options.map((opt, i) => `
        <label>
          <input type="radio" name="q${index}" value="${i}">
          ${opt}
        </label><br>
      `).join("")}
    `;
    container.appendChild(div);
  });
}

document.getElementById("submit-btn").addEventListener("click", () => {
  let score = 0;
  staticQuiz.forEach((q, index) => {
    const answer = document.querySelector(`input[name="q${index}"]:checked`);
    if (answer && parseInt(answer.value) === q.correct) {
      score++;
    }
  });
  document.getElementById("score").innerText = `Your score: ${score}/${staticQuiz.length}`;
});

// Create quiz form
document.getElementById("create-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const question = document.getElementById("question").value;
  const options = [
    document.getElementById("option1").value,
    document.getElementById("option2").value,
    document.getElementById("option3").value,
    document.getElementById("option4").value
  ];
  const correct = parseInt(document.getElementById("correct").value) - 1;

  createdQuiz.push({ question, options, correct });
  loadQuiz(createdQuiz, "created-quiz");
  e.target.reset();
});
function loadQuiz(quizData, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  quizData.forEach((q, index) => {
    const div = document.createElement("div");
    div.classList.add("question-box"); // add class for styling
    div.innerHTML = `
      <p><strong>${index + 1}. ${q.question}</strong></p>
      ${q.options.map((opt, i) => `
        <label>
          <input type="radio" name="q${index}" value="${i}">
          ${opt}
        </label><br>
      `).join("")}
    `;
    container.appendChild(div);
  });
}
