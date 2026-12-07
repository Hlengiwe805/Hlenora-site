document.addEventListener('DOMContentLoaded', () => {
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotPanel = document.getElementById('chatbotPanel');
  const chatbotForm = document.getElementById('chatbotForm');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotMessages = document.getElementById('chatbotMessages');

  if (!chatbotToggle || !chatbotPanel || !chatbotForm) {
    return;
  }

  chatbotToggle.addEventListener('click', () => {
    const isOpen = !chatbotPanel.hidden;

    chatbotPanel.hidden = isOpen;
    chatbotToggle.setAttribute('aria-expanded', String(!isOpen));

    if (!isOpen) {
      chatbotInput.focus();
    }
  });

  chatbotForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = chatbotInput.value.trim();

    if (!message) {
      return;
    }

    addMessage(message, 'user');
    chatbotInput.value = '';

    setTimeout(() => {
      addMessage(getBotReply(message), 'bot');
    }, 500);
  });

  function addMessage(message, sender) {
    const messageElement = document.createElement('div');

    messageElement.className = `chatbot-message ${sender}`;
    messageElement.textContent = message;

    chatbotMessages.appendChild(messageElement);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function getBotReply(message) {
    const lowerCaseMessage = message.toLowerCase();

    if (lowerCaseMessage.includes('price') || lowerCaseMessage.includes('cost')) {
      return 'Our poster design starts at R100, branding packages start at R500, and décor styling starts from R350.';
    }

    if (lowerCaseMessage.includes('poster')) {
      return 'Our poster design service starts at R100 and includes a custom concept, professional visual finish, and digital-ready output.';
    }

    if (lowerCaseMessage.includes('branding') || lowerCaseMessage.includes('logo')) {
      return 'Our branding package costs R500 and includes a custom logo, business card design, social media templates, and final digital designs.';
    }

    if (lowerCaseMessage.includes('decor') || lowerCaseMessage.includes('décor')) {
      return 'Our décor styling service starts from R350. Contact us for a personalised quote.';
    }

    if (
      lowerCaseMessage.includes('contact') ||
      lowerCaseMessage.includes('book') ||
      lowerCaseMessage.includes('enquiry')
    ) {
      return 'You can contact HLÉNORA through our Contact page to send an enquiry or book a service.';
    }

    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
      return 'Hello! How can I help you with HLÉNORA’s design, branding, or décor services?';
    }

    return 'Thank you for your message. Please visit our Contact page for more information or to send an enquiry.';
  }
});