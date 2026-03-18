// ===== Quiz Questions =====
const questions = [
  { question: "Do you enjoy solving logical problems?", options: ["Yes", "No"], scores: { tech: 1, creative: 0, social: 0 } },
  { question: "Do you enjoy helping people?", options: ["Yes", "No"], scores: { tech: 0, creative: 0, social: 1 } },
  { question: "Do you like designing or creating art?", options: ["Yes", "No"], scores: { tech: 0, creative: 1, social: 0 } },
  { question: "Do you enjoy working with computers or technology?", options: ["Yes", "No"], scores: { tech: 1, creative: 0, social: 0 } },
  { question: "Do you like teaching or guiding others?", options: ["Yes", "No"], scores: { tech: 0, creative: 0, social: 1 } },
  { question: "Do you enjoy creative writing or storytelling?", options: ["Yes", "No"], scores: { tech: 0, creative: 1, social: 0 } },
  { question: "Do you enjoy problem-solving in teams?", options: ["Yes", "No"], scores: { tech: 1, creative: 0, social: 1 } },
  { question: "Do you like experimenting with new ideas or inventions?", options: ["Yes", "No"], scores: { tech: 1, creative: 1, social: 0 } },
  { question: "Do you enjoy organizing or managing events?", options: ["Yes", "No"], scores: { tech: 0, creative: 0, social: 1 } },
  { question: "Do you enjoy making visual designs or graphics?", options: ["Yes", "No"], scores: { tech: 0, creative: 1, social: 0 } }
];

// ===== Career Options =====
const careerOptions = {
  tech: ["Software Developer", "Data Scientist", "Cybersecurity Analyst", "AI/ML Engineer", "Backend Developer"],
  creative: ["UI/UX Designer", "Graphic Designer", "Content Creator", "Animator", "Game Designer"],
  social: ["Psychologist", "Counselor", "Social Worker", "Teacher", "Human Resources Specialist"]
};

// ===== Quiz Logic =====
let currentQuestion = 0;
let scores = { tech: 0, creative: 0, social: 0 };
const quizContainer = document.getElementById("quiz-container");

function showQuestion() {
  const q = questions[currentQuestion];
  let html = `<h2>${q.question}</h2>`;
  q.options.forEach((opt, index) => {
    html += `<button class="option-btn" onclick="selectOption(${index})">${opt}</button>`;
  });
  quizContainer.innerHTML = html;
}

function selectOption(index) {
  const q = questions[currentQuestion];
  for (const key in q.scores) {
    scores[key] += q.scores[key];
  }

  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// ===== Show Result =====
function showResult() {
  let maxScore = 0;
  let topCategories = [];

  for (const key in scores) {
    if (scores[key] > maxScore) {
      maxScore = scores[key];
      topCategories = [key];
    } else if (scores[key] === maxScore) {
      topCategories.push(key);
    }
  }

  // Pick random category if tie
  let chosenCategory = topCategories[Math.floor(Math.random() * topCategories.length)];
  let careers = careerOptions[chosenCategory];
  let careerName = careers[Math.floor(Math.random() * careers.length)];

  // Store career for roadmap
  localStorage.setItem("selectedCareer", careerName);

  // Redirect to roadmap
  window.location.href = "result.html";
}

// ===== Start Quiz =====
showQuestion();