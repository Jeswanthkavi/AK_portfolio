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

  // 8. Direct Contact Form Handler (FormSubmit.co API + Real Email Delivery)
  const contactForm = document.getElementById('contactForm');
  const contactSubmitBtn = document.getElementById('contactSubmitBtn');
  const contactSubmitBtnText = document.getElementById('contactSubmitBtnText');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill in all fields before sending.');
        return;
      }

      // UI: Loading State
      if (contactSubmitBtn) contactSubmitBtn.disabled = true;
      if (contactSubmitBtnText) contactSubmitBtnText.textContent = 'Sending Message...';
      if (formStatus) {
        formStatus.className = 'text-xs font-mono text-center p-3 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 block';
        formStatus.innerHTML = '⏳ Delivering your message directly to Jeswanthkavi...';
      }

      try {
        const response = await fetch('https://formsubmit.co/ajax/jeswanthkavia17@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            message: message,
            _subject: `New Recruiter Inquiry: ${name} (Portfolio)`,
            _template: 'table',
            _captcha: 'false'
          })
        });

        if (response.ok) {
          showToast('✅ Message sent directly to Jeswanthkavi!');
          if (formStatus) {
            formStatus.className = 'text-xs font-mono text-center p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-300 block';
            formStatus.innerHTML = `✅ <strong>Message Delivered!</strong> Thank you <strong>${name}</strong>, your message has been sent directly to Jeswanthkavi's inbox.`;
          }
          contactForm.reset();
        } else {
          throw new Error('Form service error');
        }
      } catch (err) {
        console.error('Contact form error:', err);
        showToast('Direct delivery failed. Opening email client fallback...');
        if (formStatus) {
          formStatus.className = 'text-xs font-mono text-center p-3 rounded-xl bg-amber-50 text-amber-800 border border-amber-300 block';
          formStatus.innerHTML = `⚠️ Could not reach server. <a href="mailto:jeswanthkavia17@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')')}" class="underline font-bold">Click here to send via mail client</a>.`;
        }
      } finally {
        if (contactSubmitBtn) contactSubmitBtn.disabled = false;
        if (contactSubmitBtnText) contactSubmitBtnText.textContent = 'Send Message Directly';
      }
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
