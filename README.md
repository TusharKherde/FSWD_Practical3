# ChatBot Assistant - Setup Guide

## Overview
This is a fully functional chatbot module with API integration. It works out of the box with free APIs and can be enhanced with premium services.

## Features
✅ Interactive chat interface
✅ Predefined QA pairs
✅ Trivia questions from Open Trivia Database API
✅ Support for AI-powered responses (optional)
✅ Beautiful, responsive design
✅ Typing indicator
✅ Message scrolling

---

## Files
- **index.html** - Chatbot UI
- **style.css** - Styling (gradients, animations, responsive design)
- **script.js** - Chatbot logic and API integration
- **README.md** - This file

---

## APIs Used

### 1. **Open Trivia Database API** (FREE - Already Integrated)
- **URL:** `https://opentdb.com/api.php`
- **What it does:** Provides random trivia questions
- **Why it's free:** Community-supported project
- **How to use:** Already working! Just say "Tell me a trivia" in the chat
- **Sign up:** No registration needed - completely free!
- **Documentation:** https://opentdb.com/api_config.php

### 2. **Hugging Face Inference API** (FREE tier available - Optional)
- **URL:** `https://api-inference.huggingface.co`
- **What it does:** Powers AI-based Q&A and text generation
- **How to get it:**
  1. Go to https://huggingface.co
  2. Click "Sign Up" and create a free account
  3. Go to https://huggingface.co/settings/tokens
  4. Create a new token (read permission is enough)
  5. Copy the token and paste it in `script.js` line 3:
     ```javascript
     const HUGGINGFACE_API_KEY = 'YOUR_HUGGINGFACE_API_KEY'; // Replace with your token
     ```
- **Free tier limits:** 
  - ✅ Unlimited API calls
  - ✅ Free to use
  - ⚠️ Might have slower response times during peak hours
- **Documentation:** https://huggingface.co/docs/api-inference/quicktour

---

## Alternative APIs You Can Use

### **Google Generative AI** (Recommended for future upgrade)
- Free tier with daily limits
- Website: https://ai.google.dev
- Sign up: Free Google account needed

### **OpenAI API** 
- Paid service (~$5-15/month for chatbot usage)
- Website: https://openai.com/api
- Better quality responses but costs money

### **Rasa (Open Source)**
- Completely free, open-source chatbot framework
- Website: https://rasa.com
- For more advanced implementations

---

## How to Use

### Basic Usage (Out of the box - No API key needed):
1. Open `index.html` in your browser
2. Type a question and hit Enter or click Send
3. The chatbot will respond using predefined answers
4. Ask for trivia: "Tell me a trivia"

### Enhanced Usage (With Hugging Face API):
1. Get a free token from https://huggingface.co/settings/tokens
2. Replace `YOUR_HUGGINGFACE_API_KEY` in `script.js` with your token
3. Now the chatbot can answer more varied questions using AI

---

## Example Questions to Try

```
- Hello
- How are you?
- Tell me a trivia
- What's the date?
- Tell me a joke
- Help
- Goodbye
- What can you do?
```

---

## Customization

### Add more predefined answers:
Edit the `knowledgeBase` object in `script.js`:
```javascript
const knowledgeBase = {
    'your question': 'your answer',
    'another question': 'another answer'
};
```

### Change the chatbot name:
Edit the header in `index.html`:
```html
<h1>🤖 Your Bot Name Here</h1>
```

### Change colors:
Edit the gradient colors in `style.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

---

## Troubleshooting

**Q: The chatbot is not responding**
- Check browser console (F12 → Console tab)
- Make sure you're using a modern browser
- Try clearing browser cache

**Q: Trivia questions not loading**
- Check your internet connection
- Open Trivia Database API might be down (rare)
- Try again in a few moments

**Q: Hugging Face API not working**
- Verify your API key is correct
- Make sure it's in the right format
- Check https://status.huggingface.co for API status
- Try without the API key (local QA still works)

---

## Free API Key Setup (Quick Reference)

### For Open Trivia Database:
✅ Already works! No setup needed

### For Hugging Face:
1. Visit: https://huggingface.co/signup
2. Create account
3. Go to: https://huggingface.co/settings/tokens
4. Create new token
5. Paste in `script.js` line 3

---

## Future Enhancements
- Add multiple language support
- Integrate with more AI models
- Add chat history/local storage
- Desktop application version
- Voice input/output

---

## License
Free to use and modify for educational purposes.

---

**Created:** 2026
**Version:** 1.0
