/* ===================================================================
   JESWANTHKAVI A - EDITORIAL PORTFOLIO CONTROLLER
   Clean tactile interactions, typing effect, project filtering, modal, copy
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Current Year
  const currentYearEl = document.getElementById('currentYear');
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // 2. Typing Effect for Hero Roles
  const dynamicRole = document.getElementById('dynamicRole');
  const roles = [
    'Generative AI Engineer',
    'RAG & LLM Systems Architect',
    'FastAPI & Backend Specialist',
    'pgvector & Supabase Developer'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 85;

  function typeRole() {
    const current = roles[roleIndex];
    if (isDeleting) {
      dynamicRole.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      dynamicRole.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 85;
    }

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      typeSpeed = 2000; // Pause at end of title
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 350;
    }

    setTimeout(typeRole, typeSpeed);
  }
  if (dynamicRole) typeRole();

  // 3. Mobile Navigation Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close on clicking nav links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 4. Project Category Filtering
  const filterBtns = document.querySelectorAll('.clay-filter-btn, .filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(8px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 5. Toast Notification System
  const toast = document.getElementById('toast');
  function showToast(message) {
    if (!toast) return;
    toast.innerHTML = `
      <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <span>${message}</span>
    `;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // 6. Copy to Clipboard
  const copyBtns = document.querySelectorAll('.copy-btn');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`);
          const originalText = btn.textContent;
          btn.textContent = 'Copied!';
          btn.style.borderColor = '#047857';
          btn.style.color = '#047857';
          setTimeout(() => {
            btn.textContent = originalText;
            btn.style.borderColor = '';
            btn.style.color = '';
          }, 2000);
        });
      }
    });
  });

  // 7. Interactive RAG Simulator
  const triggerRagSim = document.getElementById('triggerRagSim');
  const ragSimText = document.getElementById('ragSimText');
  const sampleQueries = [
    {
      query: "sem_query --doc=sec_audit",
      chunk: "Chunk: \"Zero-trust RBAC with Supabase RLS isolation...\"",
      stats: "⚡ Similarity: 0.942 | Latency: 142ms | pgvector (768-D)"
    },
    {
      query: "sem_query --doc=financial_forecasting",
      chunk: "Chunk: \"LSTM & Transformer sequential volatility modeling...\"",
      stats: "⚡ Similarity: 0.968 | Latency: 98ms | pgvector (768-D)"
    },
    {
      query: "sem_query --doc=fastapi_websockets",
      chunk: "Chunk: \"High-throughput broker & connection pooling...\"",
      stats: "⚡ Similarity: 0.925 | Latency: 110ms | pgvector (768-D)"
    }
  ];
  let simIndex = 0;

  if (triggerRagSim && ragSimText) {
    triggerRagSim.addEventListener('click', () => {
      simIndex = (simIndex + 1) % sampleQueries.length;
      const sample = sampleQueries[simIndex];
      ragSimText.innerHTML = `
        <span class="text-slate-400 font-mono text-[10px]">Evaluating 768-D cosine distance...</span>
      `;
      setTimeout(() => {
        ragSimText.innerHTML = `
          ✓ ${sample.chunk}<br>
          <span class="text-tangerine-400 font-medium">${sample.stats}</span>
        `;
      }, 350);
    });
  }

  // 8. Contact Form Handler (Email redirect)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value;
      const email = document.getElementById('senderEmail').value;
      const message = document.getElementById('senderMessage').value;

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Jeswanthkavi,\n\n${message}\n\nSender: ${name} (${email})`
      );

      showToast('Opening your email client...');
      window.location.href = `mailto:jeswanthkavia17@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // 9. Resume Modal Viewer
  const resumeModal = document.getElementById('resumeModal');
  const resumeModalBtn = document.getElementById('resumeModalBtn');
  const closeResumeModal = document.getElementById('closeResumeModal');

  if (resumeModal && resumeModalBtn && closeResumeModal) {
    resumeModalBtn.addEventListener('click', () => {
      resumeModal.classList.remove('hidden');
      resumeModal.classList.add('flex');
    });

    closeResumeModal.addEventListener('click', () => {
      resumeModal.classList.add('hidden');
      resumeModal.classList.remove('flex');
    });

    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        resumeModal.classList.add('hidden');
        resumeModal.classList.remove('flex');
      }
    });
  }

  // 10. Scrollspy for Active Navigation Link
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-item');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  });
});
