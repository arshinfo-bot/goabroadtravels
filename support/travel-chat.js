(() => {
  'use strict';

  const whatsappNumber = '4915560310307';
  const whatsapp = message => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const topics = [
    {
      label: 'Tours and departure cities',
      answer: 'Explore 10-day Germany tours from Mumbai, Kolkata or Delhi, a four-capital tour, and Berlin–Paris trips.',
      link: '/tours/#packages',
      linkLabel: 'See tour packages',
    },
    {
      label: 'Prices and payments',
      answer: 'Your dates and group size determine the price. You receive a written quote in INR and make one payment after accepting it.',
      link: '/tours/#enquiry',
      linkLabel: 'Request a written quote',
    },
    {
      label: 'Flights, hotels and transfers',
      answer: 'Tell us your departure airport, dates and hotel preferences. We can quote flights, accommodation and transfers, or a land-only option.',
      link: '/tours/#enquiry',
      linkLabel: 'Share your travel details',
    },
    {
      label: 'Custom journeys',
      answer: 'Tell us which cities you want to visit, how many people are travelling, and your dates and budget. We can plan around your preferences.',
      link: '/tours/#enquiry',
      linkLabel: 'Plan a custom trip',
    },
  ];

  const widget = document.createElement('div');
  widget.className = 'gat-chat';
  widget.innerHTML = `
    <div class="gat-chat-launchers">
      <a class="gat-chat-whatsapp" data-chat-direct target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.6a8.6 8.6 0 0 1-12.4 7.7L4 20.5l1.2-4A8.6 8.6 0 1 1 20.5 11.6Z"/><path d="M9 8.1c.3-.2.5 0 .6.2l.7 1.6c.1.3-.2.6-.6 1 .6 1.3 1.7 2.4 3.1 3 .3-.4.6-.8 1-.7l1.7.8c.3.2.3.4.2.6-.3.8-.9 1.1-1.6 1.1-2.6-.2-5.8-3.1-6-5.7-.1-.8.4-1.6.9-1.9Z"/></svg>
        <span>WhatsApp</span>
      </a>
      <button class="gat-chat-open" type="button" popovertarget="gat-travel-chat" aria-haspopup="dialog" hidden>Travel chat</button>
    </div>
    <section class="gat-chat-panel" id="gat-travel-chat" popover role="dialog" aria-labelledby="gat-chat-title" hidden>
      <div class="gat-chat-header">
        <div><h2 id="gat-chat-title">Travel chat</h2><p>Go Abroad Travels</p></div>
        <button type="button" class="gat-chat-close" popovertarget="gat-travel-chat" popovertargetaction="hide" aria-label="Close travel chat">×</button>
      </div>
      <div class="gat-chat-content">
        <p>Get a quick answer below or message our team on WhatsApp.</p>
        <div class="gat-chat-topics" role="group" aria-label="Quick questions"></div>
        <div class="gat-chat-answer" aria-live="polite"></div>
        <form class="gat-chat-form" method="get" target="_blank" rel="noopener noreferrer">
          <label for="gat-chat-question">Ask our team any travel question</label>
          <textarea id="gat-chat-question" name="text" required maxlength="600" rows="2" placeholder="How can we help with your journey?"></textarea>
          <button type="submit">Continue on WhatsApp</button>
          <small>Press Send in WhatsApp to deliver your message.</small>
        </form>
      </div>
    </section>
  `;

  const direct = widget.querySelector('[data-chat-direct]');
  direct.href = whatsapp('Hello Go Abroad Travels, I have a question about my journey.');
  const panel = widget.querySelector('.gat-chat-panel');
  if (typeof panel.showPopover === 'function') {
    const launcher = widget.querySelector('.gat-chat-open');
    launcher.hidden = false;
    panel.hidden = false;

    const topicList = widget.querySelector('.gat-chat-topics');
    const answerBox = widget.querySelector('.gat-chat-answer');
    const buttons = topics.map(topic => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = topic.label;
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
        const answer = document.createElement('p');
        answer.textContent = topic.answer;
        const link = document.createElement('a');
        link.href = topic.link;
        link.textContent = topic.linkLabel;
        answerBox.replaceChildren(answer, link);
      });
      return button;
    });
    topicList.append(...buttons);

    const chatForm = widget.querySelector('.gat-chat-form');
    const question = chatForm.elements.namedItem('text');
    chatForm.action = `https://wa.me/${whatsappNumber}`;
    question.addEventListener('input', () => question.setCustomValidity(''));
    chatForm.addEventListener('submit', event => {
      if (!question.value.trim()) {
        event.preventDefault();
        question.setCustomValidity('Please enter a travel question.');
        question.reportValidity();
      }
    });
  }

  document.body.append(widget);
  const fallback = document.querySelector('[data-chat-fallback]');
  if (fallback) fallback.hidden = true;
})();
