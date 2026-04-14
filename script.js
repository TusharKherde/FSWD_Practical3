// ChatBot Configuration
const HUGGINGFACE_API_KEY = 'YOUR_HUGGINGFACE_API_KEY'; // Get from: https://huggingface.co/settings/tokens
const TRIVIA_API_URL = 'https://opentdb.com/api.php?amount=1&type=multiple'; // Free, no key needed

// DOM Elements
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// Predefined QA pairs for fallback
const knowledgeBase = {
    'hello': 'Hello! How can I help you today?',
    'hi': 'Hi there! 👋 Ask me anything!',
    'how are you': 'I\'m doing great, thanks for asking! How can I assist you?',
    'what is your name': 'I\'m ChatBot Assistant, your friendly AI helper!',
    'who created you': 'I was created as a practical exercise in web development!',
    'what can you do': 'I can answer general knowledge questions, provide trivia, and have conversations with you!',
    'help': 'You can ask me questions about general knowledge, trivia, or just chat! Try asking "Tell me a trivia" or ask me anything.',
    'joke': 'Why did the AI go to school? Because it wanted to improve its machine learning! 😄',
    'time': `The current time is: ${new Date().toLocaleTimeString()}`,
    'date': `Today's date is: ${new Date().toLocaleDateString()}`,
    'thank you': 'You\'re welcome! Is there anything else I can help you with?',
    'bye': 'Goodbye! It was nice talking to you! 👋',
    'goodbye': 'See you later! Have a great day!',
    'trivia': 'Say "Tell me a trivia" and I\'ll fetch a random trivia question for you!',
    'tell me a trivia': 'Fetching a trivia question for you...' // This will be handled specially
};

// Initialize
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Send Message Function
async function sendMessage() {
    const message = userInput.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, 'user');
    userInput.value = '';
    sendBtn.disabled = true;
    
    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message';
    typingDiv.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Get response
    const response = await getBotResponse(message);
    
    // Remove typing indicator
    typingDiv.remove();
    
    // Add bot response
    addMessage(response, 'bot');
    sendBtn.disabled = false;
}

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender === 'user' ? 'user-message' : 'bot-message'}`;
    
    const span = document.createElement('span');
    span.textContent = text;
    
    messageDiv.appendChild(span);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Get Bot Response
async function getBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check if it's a trivia request
    if (lowerMessage.includes('trivia') || lowerMessage.includes('question')) {
        return await getTriviaQuestion();
    }
    
    // Check knowledge base
    for (const [key, value] of Object.entries(knowledgeBase)) {
        if (lowerMessage.includes(key)) {
            return value;
        }
    }
    
    // Try Hugging Face API for general Q&A (if key is set)
    if (HUGGINGFACE_API_KEY !== 'YOUR_HUGGINGFACE_API_KEY') {
        try {
            return await queryHuggingFace(userMessage);
        } catch (error) {
            console.log('HuggingFace API error, using fallback');
        }
    }
    
    // Fallback response
    return "That's an interesting question! I'm not sure about that one. Try asking me about general knowledge, requesting a trivia question, or type 'help' for more options!";
}

// Query Hugging Face API
async function queryHuggingFace(question) {
    const response = await fetch(
        'https://api-inference.huggingface.co/models/deepset/roberta-base-squad2',
        {
            headers: { Authorization: `Bearer ${HUGGINGFACE_API_KEY}` },
            method: 'POST',
            body: JSON.stringify({
                inputs: {
                    question: question,
                    context: 'This is a general knowledge chatbot that helps answer questions.'
                }
            }),
        }
    );
    const result = await response.json();
    return result.answer || "I couldn't find an answer to that question.";
}

// Get Trivia Question
async function getTriviaQuestion() {
    try {
        const response = await fetch(TRIVIA_API_URL);
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            const trivia = data.results[0];
            const question = decodeHTML(trivia.question);
            const correct = decodeHTML(trivia.correct_answer);
            
            // Store for answer checking
            window.currentTrivia = { question, correct };
            
            return `📚 Trivia Question:\n\n${question}\n\nA) ${decodeHTML(trivia.incorrect_answers[0])}\nB) ${decodeHTML(trivia.incorrect_answers[1])}\nC) ${decodeHTML(trivia.incorrect_answers[2])}\nD) ${correct}`;
        }
    } catch (error) {
        console.error('Trivia API error:', error);
    }
    
    return "Sorry, I couldn't fetch a trivia question right now. Try again later!";
}

// Helper: Decode HTML entities
function decodeHTML(html) {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
}
