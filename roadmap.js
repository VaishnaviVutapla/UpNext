let career = localStorage.getItem("selectedCareer");

// ===== Roadmap Data =====
const roadmapData = {
  "Software Developer": {
    skills: ["Python / JavaScript", "Data Structures & Algorithms", "Web Development", "Databases"],
    certifications: ["AWS Certified Developer", "Oracle Java Certification"],
    internships: ["Google Software Engineering Intern", "Amazon Backend Intern", "Startup Fullstack Intern"]
  },
  "Data Scientist": {
    skills: ["Python / R", "Statistics", "Machine Learning", "Data Visualization"],
    certifications: ["IBM Data Science Professional Certificate", "Google Data Analytics"],
    internships: ["Data Analyst Intern", "AI/ML Intern", "Research Assistant"]
  },
  "Cybersecurity Analyst": {
    skills: ["Network Security", "Ethical Hacking", "SIEM Tools", "Python Scripting"],
    certifications: ["CEH", "CompTIA Security+"],
    internships: ["Security Intern at IT Firm", "Penetration Testing Intern"]
  },
  "AI/ML Engineer": {
    skills: ["Python", "TensorFlow / PyTorch", "Data Preprocessing", "Model Deployment"],
    certifications: ["TensorFlow Developer Certificate", "AWS ML Specialty"],
    internships: ["AI Research Intern", "ML Engineer Intern"]
  },
  "Backend Developer": {
    skills: ["Node.js / Django", "Databases", "API Development", "Server Management"],
    certifications: ["AWS Developer", "Microsoft Azure Fundamentals"],
    internships: ["Backend Intern at Startup", "Software Engineer Intern"]
  },
  "UI/UX Designer": {
    skills: ["Figma / Sketch", "Wireframing", "Prototyping", "User Research"],
    certifications: ["Google UX Design Certificate", "Adobe Certified Expert"],
    internships: ["UX Design Intern", "Product Design Intern"]
  },
  "Graphic Designer": {
    skills: ["Adobe Photoshop / Illustrator", "Branding", "Typography", "Digital Art"],
    certifications: ["Adobe Certified Expert", "Graphic Design Certificate"],
    internships: ["Creative Agency Intern", "Freelance Designer Intern"]
  },
  "Content Creator": {
    skills: ["Video Editing", "Script Writing", "Social Media Marketing", "SEO"],
    certifications: ["Content Marketing Certification"],
    internships: ["Media Intern", "YouTube / Social Media Intern"]
  },
  "Animator": {
    skills: ["2D / 3D Animation", "Blender / Maya", "Storyboarding", "Visual Effects"],
    certifications: ["Animation Certificate", "Adobe Certified Expert"],
    internships: ["Animation Studio Intern", "Game Animation Intern"]
  },
  "Game Designer": {
    skills: ["Game Mechanics", "Level Design", "Unity / Unreal Engine", "Storytelling"],
    certifications: ["Unity Certified Developer"],
    internships: ["Game Studio Intern", "Indie Game Intern"]
  },
  "Psychologist": {
    skills: ["Psychology Fundamentals", "Counseling Techniques", "Research Methods", "Data Analysis"],
    certifications: ["Certificate in Counseling", "Behavioral Science"],
    internships: ["Mental Health Assistant", "Research Intern"]
  },
  "Counselor": {
    skills: ["Active Listening", "Guidance Techniques", "Conflict Resolution", "Empathy"],
    certifications: ["Counseling Certificate"],
    internships: ["School / College Counselor Intern"]
  },
  "Social Worker": {
    skills: ["Community Work", "Social Policies", "Case Management", "Advocacy"],
    certifications: ["Social Work Certification"],
    internships: ["NGO Intern", "Community Service Intern"]
  },
  "Teacher": {
    skills: ["Subject Expertise", "Classroom Management", "Lesson Planning", "Communication"],
    certifications: ["Teaching Certificate", "TESOL"],
    internships: ["Teaching Assistant Intern"]
  },
  "Human Resources Specialist": {
    skills: ["Recruitment", "Employee Engagement", "HR Policies", "Payroll"],
    certifications: ["HR Certification", "SHRM Essentials"],
    internships: ["HR Intern", "Recruitment Intern"]
  }
};

// ===== Display Roadmap =====
const roadmapContainer = document.getElementById("roadmap-container");
function displayRoadmap(career) {
  const data = roadmapData[career];
  roadmapContainer.innerHTML = `
    <h2>${career}</h2>
    <h3>Skills to Learn</h3>
    <ul>${data.skills.map(skill => `<li>${skill}</li>`).join('')}</ul>
    <h3>Certifications</h3>
    <ul>${data.certifications.map(cert => `<li>${cert}</li>`).join('')}</ul>
    <h3>Internships & Opportunities</h3>
    <ul>${data.internships.map(intern => `<li>${intern}</li>`).join('')}</ul>
    <h3>Mentor Chat</h3>
    <p>Click below to chat with your AI mentor about this career.</p>
    <button class="start-btn" onclick="openMentor()">Chat with Mentor</button>
  `;
}

function openMentor() {
  alert("This will open your AI mentor chat (placeholder).");
}

displayRoadmap(career);
// ===== AI Mentor Chatbot =====
const chatWindow = document.getElementById("chat-window");
const chatInput = document.getElementById("chat-input");

function sendMessage() {
  const userText = chatInput.value.trim();
  if (!userText) return;

  // Show user message
  const userMsg = document.createElement("div");
  userMsg.className = "message user-msg";
  userMsg.innerText = userText;
  chatWindow.appendChild(userMsg);

  chatInput.value = "";
  chatWindow.scrollTop = chatWindow.scrollHeight;

  // Generate bot response (placeholder)
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.className = "message bot-msg";

    botMsg.innerText = generateBotResponse(userText);
    chatWindow.appendChild(botMsg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }, 500);
}

function generateBotResponse(userText) {
  const text = userText.toLowerCase();
  const career = localStorage.getItem("selectedCareer") || "this career";

  if (text.includes("skills")) return `To succeed in ${career}, focus on the skills listed above.`;
  if (text.includes("certification")) return `Consider the certifications in the roadmap for ${career}.`;
  if (text.includes("internship") || text.includes("opportunity")) return `Check the internships listed above or search for similar opportunities online.`;
  return `That's a great question about ${career}! Research more about it online or ask a mentor.`;
}

// Optional: press Enter to send
chatInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") sendMessage();
});