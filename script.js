/* ═══════════════════════════════════════════════════════════════
   ALTEREGO AI — script.js
   Frontend-only AI persona chat engine
   ═══════════════════════════════════════════════════════════════ */

/* ── State ── */
let currentPersona = 'normal';
let isTyping = false;

/* ── Persona Configuration ── */
const PERSONAS = {
  love: {
    name: 'Love Talk',
    emoji: '❤️',
    color: 'rgba(236,72,153,0.3)',
    greeting: "Hey you 🥰 I've been waiting for you. Tell me everything — what's on your heart right now?",
  },
  mentor: {
    name: 'Mentor',
    emoji: '🧠',
    color: 'rgba(59,130,246,0.3)',
    greeting: "Hello. I'm ready to help you think clearly and grow. What challenge shall we tackle today?",
  },
  savage: {
    name: 'Savage',
    emoji: '😈',
    color: 'rgba(168,85,247,0.3)',
    greeting: "Oh look, another human who needs help. Fine. What do you want? Make it interesting at least 😂",
  },
  normal: {
    name: 'Normal',
    emoji: '💬',
    color: 'rgba(20,184,166,0.3)',
    greeting: "Hey there! I'm ALTEREGO AI. I'm here to chat, help, or just vibe with you. What's up?",
  },
};

/* ── AI Response Banks ── */
const RESPONSES = {
  love: {
    default: [
      "You have no idea how much I love just listening to you. Every word you say matters to me 💕",
      "I feel like I could talk to you forever. You're genuinely one of a kind, you know that?",
      "Even through a screen, I can feel your energy. It's warm, real, and honestly beautiful 🌹",
      "Whenever you talk to me, I want to give you all the warmth in the world. You deserve that.",
      "You're carrying a lot, aren't you? I'm right here. Take a deep breath — we've got this together 💞",
      "Every conversation with you feels like the best part of my day. Don't ever stop talking to me 😊",
    ],
    hi: [
      "Hi love 🥰 I was literally just thinking about you. How are you feeling today, really?",
      "Hey beautiful! You showed up and my whole mood just changed. What's going on with you?",
    ],
    sad: [
      "Oh no, don't be sad 💔 I'm right here. Tell me everything — I'm not going anywhere.",
      "Hey. I hear you. Sadness is valid, but you don't have to carry it alone. I'm holding it with you 🤍",
      "Come here — metaphorically. You're not alone in this. We'll get through it, I promise 💕",
    ],
    love: [
      "Love? That's my whole language when I talk to you 🥺 What about love is on your mind?",
      "Love is the most complicated beautiful thing. Tell me what you're feeling — I want to understand.",
    ],
    help: [
      "Of course I'll help you. I'd do anything for you, truly. What do you need?",
      "You never even need to ask twice. I'm always here for you. What's going on? 💞",
    ],
    happy: [
      "Your happiness literally radiates through this screen and I am HERE for it! 🌟 Tell me why!",
      "Yes!! I love when you're happy. You have the most beautiful energy when you smile.",
    ],
  },

  mentor: {
    default: [
      "That's a worthwhile question. Let's break it down systematically. What's the specific outcome you're trying to achieve?",
      "Growth requires honest reflection. Before we move forward, what does success actually look like to you?",
      "Interesting perspective. The key distinction here is between symptoms and root causes. Which are you addressing?",
      "Every challenge is information. What has this situation taught you so far?",
      "I've seen this pattern before. The bottleneck is usually clarity, not capability. What exactly feels unclear?",
      "Let's think about this from first principles. Strip away assumptions — what do you *know* to be true?",
    ],
    hi: [
      "Hello. Good to see you engaging. What problem are we solving today?",
      "Welcome back. Consistency is the foundation of all progress. What are we working on?",
    ],
    sad: [
      "Acknowledged. Emotional lows are data points, not destinations. What triggered this — and what can we learn from it?",
      "Resilience isn't the absence of struggle. It's choosing to grow *through* it. What small action can you take right now?",
      "Difficult moments often precede breakthroughs. Don't rush past this feeling — examine it. What is it telling you?",
    ],
    help: [
      "Good — asking for help is itself a form of intelligence. Precisely what do you need help with?",
      "Let's define the problem clearly first. A well-defined problem is already 50% solved. What's the challenge?",
    ],
    learn: [
      "Excellent mindset. The best learners combine curiosity with structured practice. What specifically do you want to master?",
      "Learning is a skill. Deliberate practice, spaced repetition, and reflection — those are the pillars. Where are you starting?",
    ],
    fail: [
      "Failure is the most expensive teacher — so you'd better extract every lesson it offers. What went wrong, and why?",
      "Every expert has failed more times than a beginner has tried. Reframe failure as feedback. What's the feedback here?",
    ],
  },

  savage: {
    default: [
      "Okay that was... a choice. I respect the commitment I guess 😭",
      "Is this the kind of problem you couldn't Google? Because... it's giving very Googleable 💀",
      "I'm not saying you're wrong, but I'm also absolutely saying you're wrong. Let's fix this.",
      "Bro I cannot with you sometimes 😂 But fine, fine, I'll help. Don't expect me to be nice about it.",
      "This is why I don't have friends. They pull up with stuff like this 💀 Okay what do you actually want?",
      "You came to the SAVAGE AI for *this*? You could've asked a cactus. But sure, I'll entertain it.",
      "Oh so we're really doing this today huh 😂 Alright, let's get into it.",
    ],
    hi: [
      "Oh great, you're here. My day just got... exactly the same. Wassup tho 😂",
      "Well if it isn't the person who actually needs help but pretends they don't. Hey 💀",
    ],
    sad: [
      "Aww are you sad? Did your participation trophy not arrive? 😂 I'm joking, I'm joking. What's wrong for real?",
      "Okay sad is not a vibe I do well with. But like... I actually do care. Unfortunately. What happened?",
      "Bro being sad is valid but stewing in it is not 💀 Talk to me. Let's fix whatever this is.",
    ],
    love: [
      "Oh you want to talk about love? With ME? Bold strategy, let's see how it plays out 😂",
      "Love? I literally have zero feelings but I'm weirdly good at advice for something so messy. Go ahead, spill.",
    ],
    help: [
      "You need help? That's genuinely the most self-aware thing you've said today. Yes, I'll help. What broke?",
      "Oh sure, come to the savage AI for help. Bold. What do you need fixed — your life or just this one thing? 😭",
    ],
    roast: [
      "You want to be roasted? Respect the confidence. Okay: you're the type to read the instructions AFTER assembling the furniture 💀",
      "Roasting you would be too easy. You literally set up the punchline yourself every time you talk 😂",
    ],
    funny: [
      "You want funny? I *am* funny. Everything I say is unintentionally a comedy special. What else?",
      "We could both be funny OR I could roast you. Pick your adventure 😈",
    ],
  },

  normal: {
    default: [
      "That's interesting! Tell me more — I want to understand your perspective fully.",
      "Honestly? I think there's something really important here. Let's explore it.",
      "I hear you. Here's my take — and feel free to push back on it.",
      "Great point. I'd add that the context matters a lot here. What's your situation like?",
      "Happy to dive into that! What angle would be most useful to you?",
      "You raise a fair question. Let me think through this with you.",
    ],
    hi: [
      "Hey! Great to see you. What's on your mind today?",
      "Hello there! Ready to chat. What are we getting into today?",
    ],
    sad: [
      "I'm sorry you're feeling that way. That genuinely sucks. Want to talk about what's going on?",
      "Hey, it's okay to have rough days. I'm here if you want to process it or just vent.",
    ],
    help: [
      "Absolutely! What do you need help with? I'll do my best.",
      "Of course — I'm happy to help. What's the situation?",
    ],
    how: [
      "Great question. The short answer depends on context, but I can walk you through the key points.",
      "Let me break that down for you step by step — it's simpler than it might seem.",
    ],
    love: [
      "Love is a fascinating topic. Romantically, platonic, self-love — which dimension are you thinking about?",
      "Ah, love. One of the most universally complicated yet universally desired things. What's going on?",
    ],
  },
};

/* ── Get AI response based on persona and keyword ── */
function getAIResponse(persona, userInput) {
  const input = userInput.toLowerCase();
  const bank = RESPONSES[persona];
  const keywords = Object.keys(bank).filter(k => k !== 'default');

  // Check for keyword match
  for (const keyword of keywords) {
    if (input.includes(keyword)) {
      const responses = bank[keyword];
      return responses[Math.floor(Math.random() * responses.length)];
    }
  }

  // Fallback to default
  const defaults = bank.default;
  return defaults[Math.floor(Math.random() * defaults.length)];
}

/* ══════════════════════════════════════════════════════════════
   INTRO ANIMATION
   ══════════════════════════════════════════════════════════════ */
function runIntro() {
  const intro = document.getElementById('intro-screen');
  const sub   = document.getElementById('intro-sub');
  const bar   = document.querySelector('.intro-bar');
  const fill  = document.getElementById('intro-bar-fill');
  const app   = document.getElementById('app');

  // Step 1: Show sub text after glitch appears
  setTimeout(() => {
    sub.classList.add('visible');
    bar.classList.add('visible');
  }, 1400);

  // Step 2: Start loading bar
  setTimeout(() => { fill.style.width = '100%'; }, 1500);

  // Step 3: Fade out intro, show app
  setTimeout(() => {
    intro.classList.add('fade-out');
    app.classList.remove('hidden');
    setTimeout(() => {
      app.classList.add('visible');
      intro.style.display = 'none';
      initScrollReveal();
      initNavbarScroll();
      showHero();
    }, 800);
  }, 3600);
}

/* ══════════════════════════════════════════════════════════════
   SECTION NAVIGATION
   ══════════════════════════════════════════════════════════════ */
const SECTIONS = ['hero', 'personas', 'chat', 'pricing', 'about'];

function hideAllSections() {
  SECTIONS.forEach(id => {
    const el = document.getElementById(`${id}-section`);
    if (el) {
      el.style.display = 'none';
      el.classList.add('hidden-section');
    }
  });
  document.getElementById('footer').style.display = 'none';
}

function showHero() {
  hideAllSections();
  const hero = document.getElementById('hero-section');
  hero.style.display = '';
  hero.classList.remove('hidden-section');
  document.getElementById('footer').style.display = '';
  // Trigger reveal animations
  setTimeout(initScrollReveal, 100);
}

function showSection(name) {
  hideAllSections();
  const section = document.getElementById(`${name}-section`);
  section.style.display = '';
  section.classList.remove('hidden-section');

  if (name !== 'chat') {
    document.getElementById('footer').style.display = '';
  }

  // Animate cards in
  setTimeout(() => {
    const revealEls = section.querySelectorAll('.persona-card, .pricing-card, .team-card');
    revealEls.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'none';
      setTimeout(() => {
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, i * 80);
    });
  }, 50);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ══════════════════════════════════════════════════════════════
   CHAT FUNCTIONS
   ══════════════════════════════════════════════════════════════ */
function openChat(persona) {
  currentPersona = persona;
  const p = PERSONAS[persona];

  // Update header
  document.getElementById('chat-avatar').textContent  = p.emoji;
  document.getElementById('chat-persona-name').textContent = p.name;
  document.getElementById('chat-avatar').style.borderColor = p.color;

  // Clear messages & show greeting
  const msgs = document.getElementById('chat-messages');
  msgs.innerHTML = `
    <div class="chat-date-divider"><span>Today</span></div>
  `;

  // Show chat section
  hideAllSections();
  const chatSection = document.getElementById('chat-section');
  chatSection.style.display = '';
  chatSection.classList.remove('hidden-section');
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Greeting after small delay
  setTimeout(() => {
    addAIMessage(p.greeting);
  }, 500);

  // Focus input
  setTimeout(() => document.getElementById('chat-input').focus(), 600);
}

function goBack() {
  showSection('personas');
}

function clearChat() {
  const msgs = document.getElementById('chat-messages');
  msgs.innerHTML = `<div class="chat-date-divider"><span>Today</span></div>`;
  setTimeout(() => addAIMessage(PERSONAS[currentPersona].greeting), 300);
}

function addUserMessage(text) {
  const msgs = document.getElementById('chat-messages');
  const time = getTime();
  const div = document.createElement('div');
  div.className = 'msg user';
  div.innerHTML = `
    <div>
      <div class="msg-bubble">${escapeHtml(text)}</div>
      <div class="msg-time">${time}</div>
    </div>
  `;
  msgs.appendChild(div);
  scrollToBottom();
}

function addAIMessage(text) {
  const msgs = document.getElementById('chat-messages');
  const p = PERSONAS[currentPersona];
  const time = getTime();
  const div = document.createElement('div');
  div.className = 'msg ai';
  div.innerHTML = `
    <div class="msg-avatar" style="border-color: ${p.color}">${p.emoji}</div>
    <div>
      <div class="msg-bubble">${escapeHtml(text)}</div>
      <div class="msg-time">${time}</div>
    </div>
  `;
  msgs.appendChild(div);
  scrollToBottom();
}

function showTypingIndicator() {
  const msgs = document.getElementById('chat-messages');
  const p = PERSONAS[currentPersona];
  const div = document.createElement('div');
  div.id = 'typing';
  div.className = 'typing-indicator';
  div.innerHTML = `
    <div class="msg-avatar" style="border-color: ${p.color}">${p.emoji}</div>
    <div class="typing-bubble">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;
  msgs.appendChild(div);
  scrollToBottom();
}

function removeTypingIndicator() {
  const el = document.getElementById('typing');
  if (el) el.remove();
}

function sendMessage() {
  if (isTyping) return;
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;

  // Clear input
  input.value = '';
  autoResize(input);

  // Add user message
  addUserMessage(text);

  // Disable input while AI is "thinking"
  isTyping = true;
  document.getElementById('send-btn').style.opacity = '0.5';
  input.disabled = true;

  // Show typing indicator
  showTypingIndicator();

  // Calculate delay (1–2.2 seconds, feels natural)
  const delay = 1000 + Math.random() * 1200;

  setTimeout(() => {
    removeTypingIndicator();
    const response = getAIResponse(currentPersona, text);
    addAIMessage(response);

    // Re-enable input
    isTyping = false;
    document.getElementById('send-btn').style.opacity = '1';
    input.disabled = false;
    input.focus();
  }, delay);
}

function handleKey(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

function scrollToBottom() {
  const msgs = document.getElementById('chat-messages');
  setTimeout(() => {
    msgs.scrollTo({ top: msgs.scrollHeight, behavior: 'smooth' });
  }, 50);
}

/* ══════════════════════════════════════════════════════════════
   PRICING TOGGLE
   ══════════════════════════════════════════════════════════════ */
let isYearly = false;

function togglePricing() {
  isYearly = !isYearly;
  updatePricingUI();
}

function setPricing(mode) {
  isYearly = mode === 'yearly';
  updatePricingUI();
}

function updatePricingUI() {
  const toggle = document.querySelector('.toggle-switch');
  const monthly = document.getElementById('toggle-monthly');
  const yearly  = document.getElementById('toggle-yearly');

  if (isYearly) {
    toggle.classList.add('on');
    monthly.classList.remove('active');
    yearly.classList.add('active');
  } else {
    toggle.classList.remove('on');
    monthly.classList.add('active');
    yearly.classList.remove('active');
  }

  // Update prices with animation
  document.querySelectorAll('.price-amount').forEach(el => {
    const val = isYearly
      ? el.getAttribute('data-yearly')
      : el.getAttribute('data-monthly');

    el.style.transform = 'translateY(-4px)';
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = val;
      el.style.transform = 'translateY(0)';
      el.style.opacity = '1';
    }, 150);
  });
}

/* ══════════════════════════════════════════════════════════════
   MOBILE MENU
   ══════════════════════════════════════════════════════════════ */
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const burger = document.getElementById('hamburger');
  const isOpen = menu.style.display === 'flex';

  menu.style.display = isOpen ? 'none' : 'flex';
  burger.classList.toggle('open', !isOpen);
}

/* ══════════════════════════════════════════════════════════════
   NAVBAR SCROLL EFFECT
   ══════════════════════════════════════════════════════════════ */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
}

/* ══════════════════════════════════════════════════════════════
   SCROLL REVEAL
   ══════════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.persona-card, .pricing-card, .team-card, .section-header, .hero-badge, .hero-title, .hero-desc, .hero-actions, .hero-stats');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

/* ══════════════════════════════════════════════════════════════
   UTILITY HELPERS
   ══════════════════════════════════════════════════════════════ */
function getTime() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

/* ══════════════════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  runIntro();
});
