document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll('[data-theme-btn]');
  const toast = document.getElementById('toast');

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // 1. UI Theme Switcher with localStorage persistence
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('kkv_portfolio_theme', theme);
    themeButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeBtn === theme);
    });
  }

  const savedTheme = localStorage.getItem('kkv_portfolio_theme') || 'bento';
  applyTheme(savedTheme);

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.themeBtn;
      applyTheme(selected);
      const labels = {
        bento: 'Modern Bento Grid UI',
        editorial: 'Minimalist Editorial UI',
        terminal: 'Cyber Terminal UI'
      };
      showToast(`Switched to ${labels[selected]}`);
    });
  });

  // 2. Copy Email Utility
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied: ${email}`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  // 3. Project Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 4. Project Architecture Modal
  const projectDetails = {
    tracker: {
      title: 'Student Progress & Internship Tracker (Flask Web App)',
      summary: 'A centralized full-stack academic and career tracking system built to help students monitor semester milestones and internship pipelines.',
      highlights: [
        'Backend engineered in Python & Flask with structured RESTful routes and session management.',
        'Relational database schema storing student profiles, academic scores, and internship application stages.',
        'Responsive dashboard UI providing clear progress indicators and status filtering.'
      ]
    },
    safety: {
      title: 'Women Safety Commute App (Ongoing)',
      summary: 'A real-time mobile safety companion focused on continuous route visibility and rapid emergency response.',
      highlights: [
        'Live GPS telemetry streaming location updates during active commutes.',
        'One-tap instant emergency alert dispatch notifying trusted contacts with real-time coordinates.',
        'Cloud-backed architecture designed for low-latency reliability.'
      ]
    },
    aerospace: {
      title: 'AI-Powered Aerospace Manufacturing Compliance Validation Framework',
      summary: 'Published conference research automating regulatory verification and quality assurance checks in aerospace manufacturing.',
      highlights: [
        'Evaluates manufacturing specifications against strict aerospace compliance benchmarks.',
        'Reduces manual audit overhead via intelligent rule and anomaly validation.',
        'Authored and published as a peer-reviewed conference paper.'
      ]
    }
  };

  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModalBtn');

  document.querySelectorAll('.open-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = projectDetails[btn.dataset.project];
      if (!data) return;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = `
        <p>${data.summary}</p>
        <ul>${data.highlights.map((item) => `<li>${item}</li>`).join('')}</ul>
      `;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  // 5. Contact Form Handling
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !email || !message) {
        formFeedback.textContent = 'Please fill in all fields before sending.';
        return;
      }

      const subject = encodeURIComponent(`Internship / Opportunity Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})

${message}`);
      formFeedback.textContent = `Opening your email client to send message to chitravignesh2006@gmail.com...`;
      showToast('Message prepared for chitravignesh2006@gmail.com');
      window.location.href = `mailto:chitravignesh2006@gmail.com?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }
});
