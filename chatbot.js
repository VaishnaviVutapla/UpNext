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

    // Placeholder AI responses
    botMsg.innerText = generateBotResponse(userText);
    chatWindow.appendChild(botMsg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }, 500);
}

function generateBotResponse(userText) {
  // Simple placeholder logic
  const text = userText.toLowerCase();
  if (text.includes("skills")) return `To succeed in ${career}, focus on the skills listed above.`;
  if (text.includes("certification")) return `Consider the certifications in the roadmap for ${career}.`;
  if (text.includes("internship") || text.includes("opportunity")) return `Check the internships listed above or search for similar opportunities online.`;
  return `That's a great question about ${career}! Research more about it online or ask a mentor.`;
}