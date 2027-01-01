// js/main.js
// Load in index.html with: <script type="module" src="./js/main.js"></script>

import { PROJECTS, MORE_PROJECTS } from './data/projectData.js';
import { WORK_EXPERIENCE } from './data/workData.js';

// ---------- Toast ----------
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');
let toastTimeout;

export function showToast(msg) {
  if (!toast || !toastText) return;
  toastText.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2400);
}

// ---------- Theme Toggle ----------
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('ak-theme', isDark ? 'dark' : 'light');
    } catch (e) {}
    showToast(isDark ? 'Dark appearance' : 'Light appearance');
  });
}

// ---------- Mobile Menu ----------
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
if (mobileMenu && mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  mobileMenu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => mobileMenu.classList.add('hidden'))
  );
}

// ---------- Render Work Experience (from workData.js) ----------
const experienceList = document.getElementById('experienceList');
function renderExperience() {
  if (!experienceList) return;
  experienceList.innerHTML = WORK_EXPERIENCE.map(item => `
    <div class="accordion-item ${item.defaultOpen ? 'open' : ''} px-5 sm:px-8 py-5">
      <button type="button" class="accordion-trigger w-full flex items-start justify-between gap-4 text-left group">
        <div class="min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <h3 class="text-[15px] font-semibold tracking-tight group-hover:text-[#233DFF] dark:group-hover:text-[#4D6BFF] transition-colors">${item.company}</h3>
            ${item.current ? '<span class="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">Current</span>' : ''}
          </div>
          <p class="mt-0.5 text-[13px] text-zinc-600 dark:text-zinc-400">${item.role}</p>
          <p class="mt-0.5 sm:hidden font-mono text-[10.5px] text-zinc-500 tabular">${item.period}</p>
        </div>
        <div class="flex items-center gap-2.5 shrink-0 pt-0.5">
          <span class="font-mono text-[11px] text-zinc-500 tabular hidden sm:inline">${item.period}</span>
          <svg class="accordion-chevron w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
          </svg>
        </div>
      </button>
      <div class="accordion-content">
        <div class="accordion-inner">
          <ul class="mt-4 space-y-2.5 text-[13.5px] leading-[1.6] text-zinc-600 dark:text-zinc-400">
            ${item.bullets.map(b => `
              <li class="relative pl-4 before:content-[''] before:absolute before:left-0 before:top-[0.62em] before:w-1.5 before:h-1.5 before:rounded-full ${item.current ? 'before:bg-[#233DFF] dark:before:bg-[#4D6BFF]' : 'before:bg-zinc-400'}">
                ${b}
              </li>
            `).join('')}
          </ul>
        </div>
      </div>
    </div>
  `).join('');

  experienceList.querySelectorAll('.accordion-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.accordion-item').classList.toggle('open');
    });
  });
}

// ---------- Render More Projects (from projectData.js) ----------
const moreProjectsGrid = document.getElementById('moreProjectsGrid');
function renderMoreProjects() {
  if (!moreProjectsGrid) return;
  moreProjectsGrid.innerHTML = MORE_PROJECTS.map(p => `
    <div class="p-4 rounded-xl border hairline-border bg-white dark:bg-[#121212] ${p.spanFull ? 'sm:col-span-2' : ''}">
      <div class="flex items-center justify-between gap-2 mb-1">
        <span class="font-medium text-sm text-zinc-900 dark:text-white">${p.title}</span>
        <span class="text-[10px] font-mono text-zinc-400">${p.tag}</span>
      </div>
      <p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-2.5">${p.description}</p>
      <div class="flex items-center gap-3 font-mono text-[10.5px]">
        ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-[#233DFF] dark:text-[#4D6BFF] hover:underline">Live ↗</a>` : ''}
        <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="text-zinc-500 hover:text-zinc-900 dark:hover:text-white">GitHub ↗</a>
      </div>
    </div>
  `).join('');
}

// ---------- Toggle More Projects Drawer ----------
const toggleMoreBtn = document.getElementById('toggleMoreProjects');
const toggleMoreLabel = document.getElementById('toggleMoreProjectsLabel');
const toggleMoreChevron = document.getElementById('toggleMoreProjectsChevron');
const moreProjectsDrawer = document.getElementById('moreProjectsDrawer');
if (toggleMoreBtn && moreProjectsDrawer) {
  toggleMoreBtn.addEventListener('click', () => {
    const isOpen = moreProjectsDrawer.style.gridTemplateRows === '1fr';
    moreProjectsDrawer.style.gridTemplateRows = isOpen ? '0fr' : '1fr';
    toggleMoreBtn.setAttribute('aria-expanded', String(!isOpen));
    toggleMoreLabel.textContent = isOpen ? `View more projects (${MORE_PROJECTS.length})` : 'Show less';
    toggleMoreChevron.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
  });
}

// ---------- Copy Email Buttons ----------
document.querySelectorAll('[data-copy-email]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const email = 'aliarshadkhan02@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard');
    } catch (e) {
      showToast(email);
    }
  });
});

// ---------- Segmented Control & Main Projects ----------
const projectsList = document.getElementById('projectsList');
const segmentBtns = Array.from(document.querySelectorAll('.segment-btn'));
const segmentIndicator = document.getElementById('segmentIndicator');

function moveIndicator(activeBtn) {
  if (!activeBtn || !segmentIndicator) return;
  segmentIndicator.style.width = `${activeBtn.offsetWidth}px`;
  segmentIndicator.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
}

function renderProjects(filter = 'all') {
  if (!projectsList) return;
  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  projectsList.innerHTML = filtered.map(p => `
    <article class="project-row group px-5 sm:px-8 py-5 hover:bg-[#F7F7F5]/70 dark:hover:bg-[#121212]/70 transition-colors cursor-pointer" data-project-id="${p.id}">
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2.5 flex-wrap">
            <h3 class="text-[15.5px] font-semibold tracking-tight text-[#111111] dark:text-[#F5F5F7] group-hover:text-[#233DFF] dark:group-hover:text-[#4D6BFF] transition-colors">${p.title}</h3>
            <span class="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#F7F7F5] dark:bg-[#18181B] border hairline-border text-zinc-500">${p.badge}</span>
          </div>
          <p class="mt-1.5 text-[13.5px] leading-[1.6] text-zinc-600 dark:text-zinc-400">${p.summary}</p>
          <div class="mt-3 flex flex-wrap gap-1.5">
            ${p.stack.map(t => `<span class="font-mono text-[10px] px-2 py-0.5 rounded border hairline-border bg-white/70 dark:bg-[#121212] text-zinc-500 dark:text-zinc-400">${t}</span>`).join('')}
          </div>
          <div class="mt-3 flex flex-wrap items-center gap-3 font-mono text-[10.5px]">
            ${(p.links || []).map(l => `<a href="${l.url}" target="${l.url.startsWith('http') ? '_blank' : '_self'}" rel="noopener noreferrer" onclick="event.stopPropagation()" class="text-zinc-500 hover:text-[#233DFF] dark:hover:text-[#4D6BFF] transition-colors">${l.label} ↗</a>`).join('')}
          </div>
        </div>
        <span class="mt-1 p-1.5 rounded-lg border hairline-border bg-white dark:bg-[#121212] text-zinc-400 group-hover:text-[#233DFF] dark:group-hover:text-[#4D6BFF] transition-colors shrink-0">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
        </span>
      </div>
    </article>
  `).join('');

  projectsList.querySelectorAll('.project-row').forEach(row => {
    row.addEventListener('click', () => {
      const project = PROJECTS.find(p => p.id === row.dataset.projectId);
      if (project) openProjectSheet(project);
    });
  });
}

segmentBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    segmentBtns.forEach(b => {
      b.classList.remove('text-zinc-900', 'dark:text-white');
      b.classList.add('text-zinc-500', 'dark:text-zinc-400');
    });
    btn.classList.remove('text-zinc-500', 'dark:text-zinc-400');
    btn.classList.add('text-zinc-900', 'dark:text-white');
    moveIndicator(btn);
    renderProjects(btn.dataset.filter);
  });
});

// ---------- Project Case-Study Sheet ----------
const projectSheet = document.getElementById('projectSheet');
const sheetBadge = document.getElementById('sheetBadge');
const sheetTitle = document.getElementById('sheetTitle');
const sheetSummary = document.getElementById('sheetSummary');
const sheetHighlights = document.getElementById('sheetHighlights');
const sheetGaugesWrap = document.getElementById('sheetGaugesWrap');
const sheetGauges = document.getElementById('sheetGauges');
const sheetStack = document.getElementById('sheetStack');
const sheetFooter = document.getElementById('sheetFooter');

function openProjectSheet(p) {
  sheetBadge.textContent = p.badge;
  sheetTitle.textContent = p.title;
  sheetSummary.textContent = p.summary;
  sheetHighlights.innerHTML = (p.highlights || []).map(h => `
    <li class="relative pl-4 before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#233DFF] dark:before:bg-[#4D6BFF]">${h}</li>
  `).join('');

  if (p.lighthouse && p.lighthouse.length) {
    sheetGaugesWrap.classList.remove('hidden');
    const radius = 22;
    const circ = 2 * Math.PI * radius;
    sheetGauges.innerHTML = p.lighthouse.map(g => `
      <div class="flex flex-col items-center gap-1.5">
        <div class="relative w-14 h-14">
          <svg class="w-14 h-14" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="${radius}" fill="none" stroke="currentColor" stroke-width="4" class="text-zinc-200 dark:text-zinc-800"/>
            <circle cx="28" cy="28" r="${radius}" fill="none" stroke="${g.color}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - g.score / 100)}" class="gauge-ring"/>
          </svg>
          <span class="absolute inset-0 flex items-center justify-center font-mono text-xs font-semibold tabular">${g.score}</span>
        </div>
        <span class="font-mono text-[10px] text-zinc-500">${g.label}</span>
      </div>
    `).join('');
  } else {
    sheetGaugesWrap.classList.add('hidden');
  }

  sheetStack.innerHTML = (p.stack || []).map(s => `
    <span class="font-mono text-[10.5px] px-2.5 py-1 rounded-lg border hairline-border bg-[#F7F7F5] dark:bg-[#18181B] text-zinc-700 dark:text-zinc-300">${s}</span>
  `).join('');

  sheetFooter.innerHTML = (p.links || []).map((l, idx) => `
    <a href="${l.url}" target="${l.url.startsWith('http') ? '_blank' : '_self'}" rel="noopener noreferrer" class="press px-4 py-2 rounded-lg text-xs font-medium ${idx === 0 ? 'bg-[#111111] dark:bg-[#F5F5F7] text-white dark:text-[#0A0A0A] hover:bg-[#233DFF] dark:hover:bg-[#4D6BFF] dark:hover:text-white' : 'border hairline-border bg-white dark:bg-[#121212] text-zinc-700 dark:text-zinc-200'}">${l.label} ↗</a>
  `).join('');

  projectSheet.classList.add('open');
  projectSheet.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectSheet() {
  projectSheet.classList.remove('open');
  projectSheet.setAttribute('aria-hidden', 'true');
  const sheetPanel = document.getElementById('sheetPanel');
  if (sheetPanel) {
    sheetPanel.style.transform = '';
    sheetPanel.style.transition = '';
  }
  // Delay unlocking body scroll until the closing transition finishes
  // so momentum from the swipe doesn't scroll the page underneath
  setTimeout(() => {
    if (!projectSheet.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }, 320);
}

document.getElementById('closeSheet')?.addEventListener('click', closeProjectSheet);
projectSheet?.addEventListener('click', e => { if (e.target === projectSheet) closeProjectSheet(); });

// ---------- Mobile Swipe-Down to Close Project Sheet ----------
const sheetPanelEl = document.getElementById('sheetPanel');
if (sheetPanelEl) {
  let touchStartY = 0;
  let touchCurrentY = 0;
  let isDragging = false;
  let scrollableEl = null;

  sheetPanelEl.addEventListener('touchstart', e => {
    // Only enable on phone view (< 640px, matching Tailwind's sm breakpoint)
    if (window.innerWidth >= 640) return;
    scrollableEl = sheetPanelEl.querySelector('.overflow-y-auto');
    if (scrollableEl && scrollableEl.scrollTop > 0) return;

    touchStartY = e.touches[0].clientY;
    touchCurrentY = touchStartY;
    isDragging = true;
    sheetPanelEl.style.transition = 'none';
  }, { passive: true });

  sheetPanelEl.addEventListener('touchmove', e => {
    if (!isDragging || window.innerWidth >= 640) return;
    touchCurrentY = e.touches[0].clientY;
    const deltaY = touchCurrentY - touchStartY;

    if (deltaY > 0) {
      // Prevent browser pull-to-refresh / background scroll while dragging down
      e.preventDefault();
      sheetPanelEl.style.transform = `translateY(${deltaY}px)`;
    } else {
      isDragging = false;
      sheetPanelEl.style.transform = '';
      sheetPanelEl.style.transition = '';
    }
  }, { passive: false });

  sheetPanelEl.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    const deltaY = touchCurrentY - touchStartY;
    sheetPanelEl.style.transition = '';

    if (deltaY > 90) {
      closeProjectSheet();
    } else {
      sheetPanelEl.style.transform = '';
    }
  });
}

// ---------- Spotlight Command Palette ----------
const cmdPalette = document.getElementById('cmdPalette');
const cmdInput = document.getElementById('cmdInput');
const cmdList = document.getElementById('cmdList');

const CMD_ITEMS = [
  { label: 'Jump to About', hint: '#about', action: () => (location.hash = '#about') },
  { label: 'Jump to Experience', hint: '#experience', action: () => (location.hash = '#experience') },
  { label: 'Jump to Selected Work', hint: '#projects', action: () => (location.hash = '#projects') },
  { label: 'Jump to Technical Skills', hint: '#skills', action: () => (location.hash = '#skills') },
  { label: 'Jump to Contact', hint: '#contact', action: () => (location.hash = '#contact') },
  { label: 'Copy Email Address', hint: 'Action', action: () => navigator.clipboard.writeText('aliarshadkhan02@gmail.com').then(() => showToast('Email copied to clipboard')).catch(() => showToast('aliarshadkhan02@gmail.com')) },
  { label: 'Open Resume (PDF)', hint: 'New Tab', action: () => window.open('./assets/Ali_Arshad_Khan_Resume.pdf', '_blank', 'noopener') },
  { label: 'Toggle Dark / Light Mode', hint: 'Theme', action: () => themeToggle?.click() },
  { label: 'Open GitHub Profile', hint: 'External', action: () => window.open('https://github.com/Ali-Arshad-Khan', '_blank', 'noopener') },
  { label: 'Open ShiftWeb', hint: 'External', action: () => window.open('https://shiftweb.in', '_blank', 'noopener') }
];

function renderCmd(query = '') {
  const q = query.trim().toLowerCase();
  const matches = CMD_ITEMS.filter(i => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q));
  if (!matches.length) {
    cmdList.innerHTML = `<div class="px-3 py-6 text-center text-xs text-zinc-400">No commands found for "${query}"</div>`;
    return;
  }
  cmdList.innerHTML = matches.map((i, idx) => `
    <button type="button" data-cmd-idx="${idx}" class="w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-left hover:bg-[#F7F7F5] dark:hover:bg-zinc-800/80 transition-colors">
      <span class="font-medium text-zinc-800 dark:text-zinc-200">${i.label}</span>
      <span class="font-mono text-[10px] text-zinc-400">${i.hint}</span>
    </button>
  `).join('');
  cmdList.querySelectorAll('[data-cmd-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeCmd();
      matches[Number(btn.dataset.cmdIdx)].action();
    });
  });
}

function openCmd() {
  cmdInput.value = '';
  renderCmd();
  cmdPalette.classList.add('open');
  cmdPalette.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => cmdInput.focus(), 50);
}
function closeCmd() {
  cmdPalette.classList.remove('open');
  cmdPalette.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('cmdTrigger')?.addEventListener('click', openCmd);
cmdPalette?.addEventListener('click', e => { if (e.target === cmdPalette) closeCmd(); });
cmdInput?.addEventListener('input', e => renderCmd(e.target.value));

document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    cmdPalette?.classList.contains('open') ? closeCmd() : openCmd();
  } else if (e.key === 'Escape') {
    closeCmd();
    closeProjectSheet();
  }
});

// ---------- Scroll Reveal ----------
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ---------- Live IST Clock ----------
const istClock = document.getElementById('istClock');
function updateClock() {
  if (!istClock) return;
  try {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    istClock.textContent = `${timeStr} IST`;
  } catch (e) {}
}
updateClock();
setInterval(updateClock, 1000);

// ---------- Contact Form (Netlify Forms + local mailto fallback) ----------
document.getElementById('contactForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const msg = document.getElementById('cMsg').value.trim();

  if (!name || !email || !msg) return showToast('Please complete all fields');
  if (!email.includes('@')) return showToast('Please enter a valid email');

  const originalText = submitBtn ? submitBtn.textContent : 'Send Message';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }

  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';

  try {
    if (isLocal) {
      // Netlify Forms only run on Netlify's servers, so open mail app locally
      const subject = encodeURIComponent(`New Portfolio Message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
      window.location.href = `mailto:aliarshadkhan02@gmail.com?subject=${subject}&body=${body}`;
      form.reset();
      showToast('Opening your email app (Live Server mode)');
      return;
    }

    const formData = new FormData(form);
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString()
    });

    if (!res.ok) throw new Error('Failed to send');
    form.reset();
    showToast(`Message sent — thanks, ${name}!`);
  } catch (err) {
    showToast('Could not send right now. Please email directly.');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }
});

// ---------- Init ----------
renderExperience();
renderProjects('all');
renderMoreProjects();
window.addEventListener('load', () => moveIndicator(segmentBtns[0]));
window.addEventListener('resize', () => {
  const active = document.querySelector('.segment-btn.text-zinc-900, .segment-btn.dark\\:text-white') || segmentBtns[0];
  moveIndicator(active);
});