document.addEventListener('DOMContentLoaded', () => {
    // === Navigation Logic ===
    const navItems = document.querySelectorAll('.nav-links li');
    const viewSections = document.querySelectorAll('.view-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            item.classList.add('active');

            // Hide all views
            viewSections.forEach(view => view.classList.remove('active-view'));
            
            // Show target view
            const targetViewId = item.getAttribute('data-view');
            const targetView = document.getElementById(targetViewId);
            if (targetView) targetView.classList.add('active-view');
        });
    });

    // === Chat Tutor Logic ===
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const chatHistory = document.getElementById('chat-history');

    function appendMessage(text, isUser) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        // Font Awesome icons handled by index.html inclusion
        avatar.innerHTML = isUser ? '<i class="fa-solid fa-user"></i>' : '<i class="fa-solid fa-robot"></i>';

        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.textContent = text;

        msgDiv.appendChild(avatar);
        msgDiv.appendChild(bubble);
        chatHistory.appendChild(msgDiv);
        
        // Scroll to bottom
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function handleSend() {
        const text = chatInput.value.trim();
        if (!text) return;

        appendMessage(text, true);
        chatInput.value = '';

        // Simulate AI thinking and responding
        setTimeout(() => {
            const randomResponse = mockAiResponses[Math.floor(Math.random() * mockAiResponses.length)];
            appendMessage(randomResponse, false);
        }, 800 + Math.random() * 1000); // 0.8s to 1.8s delay
    }

    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });


    // === Flashcards Logic ===
    const flashcard = document.getElementById('active-flashcard');
    const questionEl = document.getElementById('card-question');
    const answerEl = document.getElementById('card-answer');
    const currCardNumEl = document.getElementById('current-card-num');
    const totalCardsNumEl = document.getElementById('total-cards-num');
    const prevBtn = document.getElementById('prev-card-btn');
    const nextBtn = document.getElementById('next-card-btn');
    const generateBtn = document.getElementById('generate-btn');

    let currentCardIndex = 0;

    function updateCardView() {
        // Unflip card before changing content for smoother transition
        flashcard.classList.remove('flipped');
        
        // Slight delay to allow unflip animation to start before content changes
        setTimeout(() => {
            questionEl.textContent = flashcardsData[currentCardIndex].question;
            answerEl.textContent = flashcardsData[currentCardIndex].answer;
            currCardNumEl.textContent = currentCardIndex + 1;
        }, 150);
    }

    // Init
    totalCardsNumEl.textContent = flashcardsData.length;
    updateCardView();

    flashcard.addEventListener('click', () => {
        flashcard.classList.toggle('flipped');
    });

    nextBtn.addEventListener('click', () => {
        currentCardIndex = (currentCardIndex + 1) % flashcardsData.length;
        updateCardView();
    });

    prevBtn.addEventListener('click', () => {
        currentCardIndex = (currentCardIndex - 1 + flashcardsData.length) % flashcardsData.length;
        updateCardView();
    });

    generateBtn.addEventListener('click', () => {
        // Reset to first card as a "mock" generation action
        currentCardIndex = 0;
        updateCardView();
        
        const originalText = generateBtn.innerHTML;
        generateBtn.innerHTML = '<i class="fa-solid fa-check"></i> Generated!';
        setTimeout(() => {
            generateBtn.innerHTML = originalText;
        }, 2000);
    });
});
