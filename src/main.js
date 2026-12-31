/* ==========================================================================
   DEVELOPER PORTFOLIO - MAIN APPLICATION ORCHESTRATOR
   Vishnu Vardhan (vishnuvardhan077)
   ========================================================================== */

import { initHeroScene, toggleWireframe, switchGeometryCore, triggerParticleBurst, updateHeroThemeColor } from './three/heroScene.js';
import { initSkillUniverse, setLayout } from './three/skillUniverse.js';
import { initPlayground, setPlaygroundGeometry, setPlaygroundColor, setPlaygroundSpeed, setPlaygroundMetalness, setPlaygroundRoughness, togglePlaygroundWireframe, spawnStudioParticles } from './three/playground.js';
import { initProjectMini3D, attachMini3DToBanner, updateProjectMiniColors } from './three/project3D.js';
import { toggleAudio, playHoverSound, playClickSound, playWarpSound } from './utils/audio.js';
import { getNextTheme } from './utils/themeManager.js';

let currentThemeKey = 'dark';

const projectDetails = {
  'swing-socket-chat': {
    title: 'SwingSocket Chat',
    badge: 'Java Swing',
    desc: 'Two-way desktop chat application built with Java Swing and TCP sockets. Features non-blocking background networking, live status updates, timestamps, word wrapping, auto-scroll, reconnect support, clean exit handling, and automated GitHub Actions builds publishing runnable JARs.',
    repo: 'https://github.com/vishnuvardhan077/swing-socket-chat',
    live: 'https://github.com/vishnuvardhan077/swing-socket-chat/releases/tag/v1.0.0',
    tags: ['Java', 'Swing', 'TCP Sockets', 'GitHub Actions', 'v1.0.0 Release']
  },
  'cricket-chronicle': {
    title: 'cricket-chronicle',
    badge: 'React App',
    desc: 'Interactive React 18 & Vite cricket web application featuring player dossiers, career comparison tools, Dream XI team builder, formats & all-time records, timeline, and interactive quiz.',
    repo: 'https://github.com/vishnuvardhan077/cricket-chronicle',
    live: 'https://vishnuvardhan077.github.io/cricket-chronicle/',
    tags: ['React 18', 'Vite', 'JavaScript', 'Lucide Icons', 'GitHub Pages']
  },
  'portfolio-mern': {
    title: 'portfolio-mern',
    badge: '3D Portfolio',
    desc: 'Interactive 3D WebGL developer portfolio built with Three.js, Vite, and live GitHub API integration featuring a 3D skill universe, interactive 3D studio, and dynamic repo syncing.',
    repo: 'https://github.com/vishnuvardhan077/portfolio-mern',
    live: 'https://vishnuvardhan077.github.io/portfolio-mern/',
    tags: ['JavaScript', 'Three.js', 'WebGL', 'Vite', 'GitHub Pages']
  },
  'simple-calculator': {
    title: 'simple-calculator',
    badge: 'Web App',
    desc: 'Clean, responsive web calculator built with HTML5, CSS3, and JavaScript, hosted live on GitHub Pages for fast arithmetic in any browser.',
    repo: 'https://github.com/vishnuvardhan077/simple-calculator',
    live: 'https://vishnuvardhan077.github.io/simple-calculator/',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages']
  },
  'bank_management_system': {
    title: 'bank_management_system',
    badge: 'Java OOP',
    desc: 'Java object-oriented banking application implementing a BankAccount class with auto-generated account IDs, formatted bank account numbers, holder info, and balance operations.',
    repo: 'https://github.com/vishnuvardhan077/bank_management_system',
    live: '',
    tags: ['Java', 'OOP', 'Banking Logic', 'Collections']
  },
  'Student_Course_Management_System': {
    title: 'Student Course Management System',
    badge: 'Java App',
    desc: 'Modular Java application featuring Admin, Student, Course, and StudentManagementSystem classes for course enrollments, grade processing, and academic records.',
    repo: 'https://github.com/vishnuvardhan077/Student_Course_Management_System',
    live: '',
    tags: ['Java', 'OOP Architecture', 'Management System']
  },
  'Mini-project': {
    title: 'Mini-project (Course Portal)',
    badge: 'Portal',
    desc: 'Course registration portal project containing system documentation and implementation modules for student course workflows.',
    repo: 'https://github.com/vishnuvardhan077/Mini-project',
    live: '',
    tags: ['Web Portal', 'Course Registration', 'Documentation']
  },
  'java-project': {
    title: 'java-project Repository',
    badge: 'Java Core',
    desc: 'Core Java repository containing object-oriented programming exercises, algorithms, and foundational problem-solving code.',
    repo: 'https://github.com/vishnuvardhan077/java-project',
    live: '',
    tags: ['Java Core', 'Algorithms', 'Data Structures']
  },
  'cricket-extension': {
    title: 'cricket-extension (Cricket Master Hub)',
    badge: 'Extension',
    desc: 'Manifest V3 Google Chrome Extension delivering a custom New Tab scoreboard dashboard, match quizzes, reflex game, and background notifications.',
    repo: 'https://github.com/vishnuvardhan077/cricket-extension',
    live: '',
    tags: ['JavaScript ES6+', 'Manifest V3', 'HTML5/CSS3', 'Storage API']
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initWelcomePortal();
  initCustomCursor();
  initAudioControls();
  initThemeSwitcher();
  initHeroSection();
  initTypewriter();
  initSkillsUniverseSection();
  init3DTiltCards();
  initProjectMini3D();
  initProjectFilters();
  initGitHubSync();
  init3DStudioSection();
  initContactForm();
  initNavigation();
});

/* Welcome Overlay Handler */
function initWelcomePortal() {
  const portal = document.getElementById('welcome-portal');
  const enterBtn = document.getElementById('enter-portal-btn');

  if (enterBtn && portal) {
    enterBtn.addEventListener('click', () => {
      playWarpSound();
      triggerParticleBurst();
      portal.classList.add('fade-out');
      setTimeout(() => {
        portal.style.display = 'none';
      }, 800);
    });
  }
}

/* Custom Glowing Cursor */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const blur = document.getElementById('cursor-blur');

  if (!cursor || !blur) return;

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;

    blur.style.left = `${e.clientX}px`;
    blur.style.top = `${e.clientY}px`;
  });

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, input, textarea, .tilt-card, .btn-chip')) {
      cursor.style.width = '24px';
      cursor.style.height = '24px';
      playHoverSound();
    } else {
      cursor.style.width = '10px';
      cursor.style.height = '10px';
    }
  });
}

/* Audio Controls */
function initAudioControls() {
  const soundBtn = document.getElementById('sound-btn');
  const soundIcon = document.getElementById('sound-icon');

  if (!soundBtn) return;

  soundBtn.addEventListener('click', () => {
    const enabled = toggleAudio();
    soundIcon.className = enabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
    showToast(enabled ? 'Audio FX Enabled' : 'Audio Muted');
  });
}

/* Theme Switcher Handler */
function initThemeSwitcher() {
  const themeBtn = document.getElementById('ai-theme-morph-btn');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const { key, theme } = getNextTheme(currentThemeKey);
      currentThemeKey = key;
      applyTheme(theme);
    });
  }
}

function applyTheme(theme) {
  playWarpSound();
  triggerParticleBurst();

  document.body.className = theme.className;

  updateHeroThemeColor(theme.primaryNum, theme.secondaryNum);
  setPlaygroundColor(theme.primaryHex);
  updateProjectMiniColors(theme.primaryHex);

  showToast(`🎨 Theme: ${theme.name}`);
}

function showToast(msg) {
  const toast = document.getElementById('audio-toast');
  const toastText = document.getElementById('toast-text');
  if (toast && toastText) {
    toastText.textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
  }
}

/* Hero Section 3D Scene */
function initHeroSection() {
  const container = document.getElementById('hero-canvas-container');
  if (container) {
    initHeroScene(container);
  }

  const wireframeBtn = document.getElementById('hero-wireframe-toggle');
  if (wireframeBtn) {
    wireframeBtn.addEventListener('click', () => {
      playClickSound();
      const active = toggleWireframe();
      wireframeBtn.classList.toggle('active', active);
    });
  }

  const burstBtn = document.getElementById('hero-particle-burst');
  if (burstBtn) {
    burstBtn.addEventListener('click', () => {
      playWarpSound();
      triggerParticleBurst();
    });
  }

  const shapeBtn = document.getElementById('hero-shape-change');
  if (shapeBtn) {
    shapeBtn.addEventListener('click', () => {
      playWarpSound();
      switchGeometryCore();
      shapeBtn.querySelector('i').className = 'fa-solid fa-sync fa-spin';
      setTimeout(() => {
        shapeBtn.querySelector('i').className = 'fa-solid fa-shapes';
      }, 500);
    });
  }
}

/* Typewriter Text Animation */
function initTypewriter() {
  const typewriter = document.getElementById('typewriter');
  if (!typewriter) return;

  const phrases = [
    'AI & ML Portfolio',
    'Java & Python Projects',
    '3D Web Experiences',
    'DSA & Robotics Explorer'
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function type() {
    const current = phrases[phraseIdx];
    
    if (isDeleting) {
      typewriter.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typewriter.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === current.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* 3D Skills Universe Section */
function initSkillsUniverseSection() {
  const container = document.getElementById('skills-canvas-container');
  if (!container) return;

  initSkillUniverse(container, (skill) => {
    playWarpSound();
    updateSkillDetailCard(skill);
  });

  const layoutBtns = document.querySelectorAll('.layout-toggle-btns .btn-chip');
  layoutBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playClickSound();
      layoutBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (btn.id === 'skill-layout-sphere') setLayout('sphere');
      if (btn.id === 'skill-layout-helix') setLayout('helix');
      if (btn.id === 'skill-layout-grid') setLayout('grid');
    });
  });
}

function updateSkillDetailCard(skill) {
  const nameEl = document.getElementById('skill-detail-name');
  const catEl = document.getElementById('skill-detail-category');
  const progressEl = document.getElementById('skill-detail-progress');
  const descEl = document.getElementById('skill-detail-desc');
  const iconEl = document.getElementById('skill-detail-icon');
  const projectsEl = document.getElementById('skill-detail-projects');

  if (nameEl) nameEl.textContent = skill.name;
  if (catEl) catEl.textContent = skill.category;
  if (progressEl) progressEl.style.width = skill.level;
  if (descEl) descEl.textContent = skill.desc;
  if (iconEl) iconEl.innerHTML = `<i class="${skill.icon}"></i>`;

  if (projectsEl) {
    projectsEl.innerHTML = skill.projects.map(p => `<span class="tag">${p}</span>`).join('');
  }
}

/* 3D Tilt Card Effect */
function bindTiltCard(card) {
  if (!card || card.dataset.tiltBound === 'true') return;
  card.dataset.tiltBound = 'true';

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}

function init3DTiltCards() {
  document.querySelectorAll('.tilt-card').forEach(bindTiltCard);
}

/* Project Filter & Modal Handling */
function openProjectModal(id) {
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBadge = document.getElementById('modal-badge');
  const modalDesc = document.getElementById('modal-desc');
  const modalRepo = document.getElementById('modal-repo-link');
  const modalLive = document.getElementById('modal-live-link');
  const tagsContainer = document.getElementById('modal-tags');

  const details = projectDetails[id];
  if (!details || !modal) return;

  playWarpSound();
  if (modalTitle) modalTitle.textContent = details.title;
  if (modalBadge) modalBadge.textContent = details.badge || 'GitHub Repo';
  if (modalDesc) modalDesc.textContent = details.desc;

  if (modalRepo) {
    if (details.repo) {
      modalRepo.href = details.repo;
      modalRepo.classList.remove('hidden');
    } else {
      modalRepo.classList.add('hidden');
    }
  }

  if (modalLive) {
    if (details.live) {
      modalLive.href = details.live;
      modalLive.classList.remove('hidden');
    } else {
      modalLive.classList.add('hidden');
    }
  }

  if (tagsContainer) {
    tagsContainer.innerHTML = details.tags.map(t => `<span class="tag">${t}</span>`).join('');
  }

  modal.classList.remove('hidden');
}

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectsGrid = document.getElementById('projects-grid');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playClickSound();
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      const projectCards = document.querySelectorAll('.project-card');

      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });

  if (projectsGrid) {
    projectsGrid.addEventListener('click', (e) => {
      const inspectBtn = e.target.closest('.inspect-project-btn');
      if (inspectBtn) {
        openProjectModal(inspectBtn.getAttribute('data-id'));
      }
    });
  }

  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const dismissBtn = document.getElementById('modal-dismiss-btn');

  if (closeBtn && modal) closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  if (dismissBtn && modal) dismissBtn.addEventListener('click', () => modal.classList.add('hidden'));
}

function classifyRepoCategory(repo) {
  const lang = (repo.language || '').toLowerCase();
  const name = (repo.name || '').toLowerCase();
  if (name.includes('extension')) return 'extension';
  if (lang === 'java' || name.includes('java') || name.includes('bank') || name.includes('student')) return 'java';
  return 'mern';
}

function createRepoCard(repo) {
  const category = classifyRepoCategory(repo);
  const card = document.createElement('div');
  card.className = 'project-card glass-panel tilt-card';
  card.setAttribute('data-category', category);
  card.setAttribute('data-id', repo.name);

  const lang = repo.language || (category === 'java' ? 'Java' : 'Web');
  const desc = repo.description && repo.description !== repo.name
    ? repo.description
    : `GitHub repository by Vishnu Vardhan (${lang}).`;
  const liveBtn = repo.homepage
    ? `<a href="${repo.homepage}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live</a>`
    : '';
  const starsTag = repo.stargazers_count > 0
    ? `<span class="tag"><i class="fa-solid fa-star" style="color:#f59e0b;"></i> ${repo.stargazers_count}</span>`
    : '';

  card.innerHTML = `
    <div class="card-glow"></div>
    <div class="project-banner bg-gradient-6">
      <div class="project-3d-badge"><i class="fa-brands fa-github"></i> ${lang}</div>
      <div class="project-icon-large"><i class="fa-solid fa-code-branch"></i></div>
    </div>
    <div class="project-body">
      <h3 class="project-title">${repo.name}</h3>
      <p class="project-desc">${desc}</p>
      <div class="project-tags">
        <span class="tag">${lang}</span>
        <span class="tag">GitHub</span>
        ${starsTag}
      </div>
      <div class="project-actions">
        <button class="btn btn-sm btn-primary inspect-project-btn" data-id="${repo.name}">
          <i class="fa-solid fa-eye"></i> Details
        </button>
        ${liveBtn}
        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
          <i class="fa-brands fa-github"></i> Code
        </a>
      </div>
    </div>
  `;

  projectDetails[repo.name] = {
    title: repo.name,
    badge: lang,
    desc,
    repo: repo.html_url,
    live: repo.homepage || '',
    tags: [lang, 'GitHub', ...(repo.topics || [])]
  };

  return card;
}

/* GitHub API Live Sync */
async function initGitHubSync() {
  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch('https://api.github.com/users/vishnuvardhan077'),
      fetch('https://api.github.com/users/vishnuvardhan077/repos?per_page=100&sort=updated')
    ]);

    if (profileRes.ok) {
      const profile = await profileRes.json();
      const repoCountEl = document.getElementById('stat-repo-count');
      const syncStatusEl = document.getElementById('github-sync-status');
      if (repoCountEl && typeof profile.public_repos === 'number') {
        repoCountEl.textContent = `${profile.public_repos}`;
      }
      if (syncStatusEl && typeof profile.public_repos === 'number') {
        syncStatusEl.innerHTML = `<i class="fa-brands fa-github"></i> Live Sync with GitHub API (vishnuvardhan077 • ${profile.public_repos} public repos)`;
      }
    }

    if (!reposRes.ok) return;
    const repos = await reposRes.json();
    const grid = document.getElementById('projects-grid');

    repos.forEach(repo => {
      if (repo.name === 'vishnuvardhan077') return;

      const card = document.querySelector(`.project-card[data-id="${repo.name}"]`);
      if (card) {
        const descEl = card.querySelector('.project-desc');
        if (descEl && repo.description && repo.description.toLowerCase() !== repo.name.toLowerCase()) {
          descEl.textContent = repo.description;
        }

        if (repo.stargazers_count > 0) {
          const tags = card.querySelector('.project-tags');
          if (tags && !tags.textContent.includes(`${repo.stargazers_count}`)) {
            tags.innerHTML += `<span class="tag"><i class="fa-solid fa-star" style="color:#f59e0b;"></i> ${repo.stargazers_count}</span>`;
          }
        }
      } else if (grid) {
        const newCard = createRepoCard(repo);
        grid.insertBefore(newCard, grid.firstChild);
        bindTiltCard(newCard);
        attachMini3DToBanner(newCard.querySelector('.project-banner'));
      }
    });
  } catch (e) {
    // Fallback gracefully to pre-rendered cards
  }
}

/* 3D Studio Section */
function init3DStudioSection() {
  const container = document.getElementById('playground-canvas-container');
  const fpsEl = document.getElementById('fps-counter');

  if (container) {
    initPlayground(container, (fps) => {
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;
    });
  }

  const geoChips = document.querySelectorAll('.studio-controls-panel .chip-btn');
  geoChips.forEach(chip => {
    chip.addEventListener('click', () => {
      playClickSound();
      geoChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      setPlaygroundGeometry(chip.getAttribute('data-geo'));
    });
  });

  const colorDots = document.querySelectorAll('.color-dot');
  colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
      playClickSound();
      colorDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      setPlaygroundColor(dot.getAttribute('data-color'));
    });
  });

  const speedSlider = document.getElementById('slider-speed');
  if (speedSlider) {
    speedSlider.addEventListener('input', (e) => {
      document.getElementById('val-speed').textContent = `${e.target.value}x`;
      setPlaygroundSpeed(e.target.value);
    });
  }

  const metalSlider = document.getElementById('slider-metal');
  if (metalSlider) {
    metalSlider.addEventListener('input', (e) => {
      document.getElementById('val-metal').textContent = e.target.value;
      setPlaygroundMetalness(e.target.value);
    });
  }

  const roughSlider = document.getElementById('slider-rough');
  if (roughSlider) {
    roughSlider.addEventListener('input', (e) => {
      document.getElementById('val-rough').textContent = e.target.value;
      setPlaygroundRoughness(e.target.value);
    });
  }

  const wireframeBtn = document.getElementById('studio-wireframe-toggle');
  if (wireframeBtn) {
    wireframeBtn.addEventListener('click', () => {
      playClickSound();
      const active = togglePlaygroundWireframe();
      wireframeBtn.classList.toggle('active', active);
    });
  }

  const particleBtn = document.getElementById('studio-spawn-particles');
  if (particleBtn) {
    particleBtn.addEventListener('click', () => {
      playWarpSound();
      spawnStudioParticles();
    });
  }
}

/* Contact Form Submission */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const statusEl = document.getElementById('contact-status');
  const directMailtoLink = document.getElementById('direct-mailto-link');
  const directGmailLink = document.getElementById('direct-gmail-link');

  if (!form) return;

  const RECIPIENT_EMAIL = 'venkatavishnureddy122@gmail.com';
  const FORM_ENDPOINT = 'https://splitforms.com/f/kl_vcqvcs36pgm4967usr2q';

  function getFormFields() {
    return {
      name: (document.getElementById('contact-name')?.value || '').trim(),
      email: (document.getElementById('contact-email')?.value || '').trim(),
      subject: (document.getElementById('contact-subject')?.value || '').trim(),
      message: (document.getElementById('contact-message')?.value || '').trim()
    };
  }

  function buildMailtoHref(name, email, subject, message) {
    const mailSubject = encodeURIComponent(subject || 'Portfolio Contact');
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
  }

  function buildGmailHref(name, email, subject, message) {
    const mailSubject = encodeURIComponent(subject || 'Portfolio Contact');
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${RECIPIENT_EMAIL}&su=${mailSubject}&body=${mailBody}`;
  }

  function setStatus(type, htmlContent) {
    if (!statusEl) return;
    statusEl.className = `contact-status ${type}`;
    statusEl.innerHTML = htmlContent;
  }

  function renderFallbackStatus(noticeText, name, email, subject, message) {
    if (!statusEl) return;
    statusEl.className = 'contact-status error';
    statusEl.replaceChildren();

    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-triangle-exclamation';

    const text = document.createTextNode(` ${noticeText} `);

    const gmailLink = document.createElement('a');
    gmailLink.href = buildGmailHref(name, email, subject, message);
    gmailLink.target = '_blank';
    gmailLink.rel = 'noopener noreferrer';
    gmailLink.textContent = 'Send via Gmail Web';

    const sep = document.createTextNode(' · ');

    const mailtoLink = document.createElement('a');
    mailtoLink.href = buildMailtoHref(name, email, subject, message);
    mailtoLink.textContent = 'Open Mail App';

    statusEl.append(icon, text, gmailLink, sep, mailtoLink, document.createTextNode('.'));
  }

  if (directMailtoLink) {
    directMailtoLink.addEventListener('click', () => {
      const { name, email, subject, message } = getFormFields();
      if (name || email || subject || message) {
        directMailtoLink.href = buildMailtoHref(name, email, subject, message);
      }
    });
  }

  if (directGmailLink) {
    directGmailLink.addEventListener('click', () => {
      const { name, email, subject, message } = getFormFields();
      if (name || email || subject || message) {
        directGmailLink.href = buildGmailHref(name, email, subject, message);
      }
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const { name, email, subject, message } = getFormFields();
    const botcheck = form.querySelector('input[name="botcheck"]');
    if (botcheck && botcheck.checked) return;

    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    }
    setStatus('success', '<i class="fa-solid fa-paper-plane"></i> Sending your message to Vishnu...');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json'
        },
        body: new FormData(form),
        signal: controller.signal
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess = response.ok && (data.success === true || data.success === 'true');

      if (!isSuccess) {
        throw new Error(data.message || 'Email service returned an error.');
      }

      playWarpSound();
      triggerParticleBurst();
      showToast('Message delivered to Vishnu’s email!');
      setStatus(
        'success',
        '<i class="fa-solid fa-circle-check"></i> Message sent! Vishnu will receive your message at <strong>venkatavishnureddy122@gmail.com</strong>.'
      );
      form.reset();
    } catch (err) {
      showToast('Use Gmail Web or Mail App below');
      renderFallbackStatus(
        'Direct form delivery could not complete right now.',
        name, email, subject, message
      );
    } finally {
      clearTimeout(timeoutId);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  });
}

/* Navigation Scroll & Mobile Menu */
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const backToTop = document.getElementById('back-to-top');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      playClickSound();
      navMenu.classList.toggle('active');
    });
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      playWarpSound();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
