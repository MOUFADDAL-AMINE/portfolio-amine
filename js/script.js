/* ══════════════════════════════════════
   SCRIPT — Animated Developer Portfolio
   ══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    initMouseGlow();
    initHeader();
    initMobileMenu();
    initScrollReveal();
    initStack();
    initProjects();
    initJourney();
    initTimelineScroll();
    initCountUp();
    initMagneticButton();
    initTypewriter();
    initThemeSwitcher();
    initContactForm();
});

/* ═══════════════════════════════════
   MOUSE GLOW — follows cursor
   ═══════════════════════════════════ */
function initMouseGlow() {
    const glow = document.getElementById('mouse-glow');
    if (!glow) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        glow.classList.add('visible');
    });

    document.addEventListener('mouseleave', () => {
        glow.classList.remove('visible');
    });

    function animate() {
        // Smooth lerp
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;
        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';
        requestAnimationFrame(animate);
    }
    animate();
}

/* ═══════════════════════════════════
   HEADER — scroll glass effect
   ═══════════════════════════════════ */
function initHeader() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
}

/* ═══════════════════════════════════
   MOBILE MENU
   ═══════════════════════════════════ */
function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const navbar = document.getElementById('navbar');
    const links = document.querySelectorAll('.nav-links a');

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navbar.classList.toggle('active');
        document.body.style.overflow = navbar.classList.contains('active') ? 'hidden' : '';
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navbar.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ═══════════════════════════════════
   SCROLL REVEAL
   ═══════════════════════════════════ */
function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    elements.forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════
   TECH STACK — stagger entrance
   ═══════════════════════════════════ */
function initStack() {
    const grid = document.getElementById('stack-grid');
    if (!grid || !portfolioData.stack) return;

    portfolioData.stack.forEach((tech, i) => {
        const el = document.createElement('div');
        el.className = 'stack-item';
        el.innerHTML = `<i class='bx ${tech.icon}'></i> ${tech.name}`;
        el.style.transitionDelay = `${i * 0.05}s`;
        grid.appendChild(el);
    });

    // Observe the grid to trigger stagger
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = grid.querySelectorAll('.stack-item');
                items.forEach(item => item.classList.add('visible'));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    observer.observe(grid);
}

/* ═══════════════════════════════════
   PROJECTS — filters + cards
   ═══════════════════════════════════ */
function initProjects() {
    const filtersContainer = document.getElementById('project-filters');
    const listContainer = document.getElementById('projects-list');
    if (!filtersContainer || !listContainer) return;

    portfolioData.filters.forEach((filter, i) => {
        const btn = document.createElement('button');
        btn.className = 'filter-btn' + (i === 0 ? ' active' : '');
        btn.textContent = filter;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProjects(filter);
        });
        filtersContainer.appendChild(btn);
    });

    renderProjects('All');
}

function renderProjects(filter) {
    const container = document.getElementById('projects-list');
    container.innerHTML = '';

    const filtered = filter === 'All'
        ? portfolioData.projects
        : portfolioData.projects.filter(p => p.category === filter || (Array.isArray(p.categories) && p.categories.includes(filter)));

    filtered.forEach((project, i) => {
        const tagsHTML = project.tags.map(t => `<span>${t}</span>`).join('');
        const featuresHTML = project.features && project.features.length > 0
            ? `<ul class="project-features">
                ${project.features.map(f => `<li><i class='bx bx-check-circle'></i> <span>${f}</span></li>`).join('')}
               </ul>`
            : '';

        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.transitionDelay = `${i * 0.1}s`;
        card.innerHTML = `
            <div class="project-card-img">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
            </div>
            <div class="project-card-body">
                <div class="project-card-category">${project.category}</div>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                ${featuresHTML}
                <div class="project-tags">${tagsHTML}</div>
            </div>
        `;
        container.appendChild(card);
    });

    // Trigger entrance animation
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            container.querySelectorAll('.project-card').forEach(card => {
                card.classList.add('visible');
            });
        });
    });
}

function filterProjects(filter) {
    const container = document.getElementById('projects-list');

    // Fade out current cards
    container.classList.add('filtering');
    container.querySelectorAll('.project-card').forEach(card => {
        card.classList.remove('visible');
    });

    // After fade out, render new cards
    setTimeout(() => {
        container.classList.remove('filtering');
        renderProjects(filter);
    }, 300);
}

/* ═══════════════════════════════════
   JOURNEY / TIMELINE
   ═══════════════════════════════════ */
function initJourney() {
    const container = document.getElementById('timeline');
    if (!container || !portfolioData.journey) return;

    portfolioData.journey.forEach((item, i) => {
        const imgHTML = item.image
            ? `<img src="${item.image}" alt="${item.company}" class="timeline-img">`
            : '';

        const el = document.createElement('div');
        el.className = 'timeline-item';
        el.style.transitionDelay = `${i * 0.12}s`;
        el.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-date">${item.date}</div>
            <h3>${item.title}</h3>
            <h4>${item.company}</h4>
            <p>${item.description}</p>
            ${imgHTML}
        `;
        container.appendChild(el);
    });

    // Stagger reveal for timeline items
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });

    container.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
}

/* ═══════════════════════════════════
   TIMELINE SCROLL PROGRESS
   ═══════════════════════════════════ */
function initTimelineScroll() {
    const timeline = document.getElementById('timeline');
    const progress = document.getElementById('timeline-progress');
    if (!timeline || !progress) return;

    window.addEventListener('scroll', () => {
        const rect = timeline.getBoundingClientRect();
        const timelineTop = rect.top + window.scrollY;
        const timelineHeight = timeline.offsetHeight;
        const scrollPos = window.scrollY + window.innerHeight * 0.6;

        if (scrollPos > timelineTop) {
            const pct = Math.min((scrollPos - timelineTop) / timelineHeight, 1);
            progress.style.height = (pct * 100) + '%';
        } else {
            progress.style.height = '0%';
        }
    });
}

/* ═══════════════════════════════════
   COUNT-UP ANIMATION
   ═══════════════════════════════════ */
function initCountUp() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                animateCount(el, 0, target, 1500);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => observer.observe(num));
}

function animateCount(el, start, end, duration) {
    let startTime = null;
    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * (end - start) + start);
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

/* ═══════════════════════════════════
   MAGNETIC BUTTON
   ═══════════════════════════════════ */
function initMagneticButton() {
    const btn = document.getElementById('cta-btn');
    if (!btn) return;

    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
}

/* ═══════════════════════════════════
   TYPEWRITER — Code Snapshot
   ═══════════════════════════════════ */
function initTypewriter() {
    const codeBlock = document.querySelector('#code-typewriter code');
    if (!codeBlock) return;

    const codeLines = [
        { text: 'const ', cls: 'code-keyword' },
        { text: 'roles', cls: 'code-var' },
        { text: ' = [', cls: '' },
        { text: '"Backend"', cls: 'code-string' },
        { text: ', ', cls: '' },
        { text: '"Frontend"', cls: 'code-string' },
        { text: ', ', cls: '' },
        { text: '"Full-Stack"', cls: 'code-string' },
        { text: '];\n\n', cls: '' },
        { text: 'const ', cls: 'code-keyword' },
        { text: 'dev', cls: 'code-var' },
        { text: ' = {\n', cls: '' },
        { text: '    name', cls: 'code-prop' },
        { text: ':     ', cls: '' },
        { text: '"Amine Moufaddal"', cls: 'code-string' },
        { text: ',\n', cls: '' },
        { text: '    role', cls: 'code-prop' },
        { text: ':     roles[', cls: '' },
        { text: '2', cls: 'code-number' },
        { text: '],\n', cls: '' },
        { text: '    age', cls: 'code-prop' },
        { text: ':      ', cls: '' },
        { text: '22', cls: 'code-number' },
        { text: ',\n', cls: '' },
        { text: '    location', cls: 'code-prop' },
        { text: ': ', cls: '' },
        { text: '"Casablanca, Morocco"', cls: 'code-string' },
        { text: ',\n', cls: '' },
        { text: '    email', cls: 'code-prop' },
        { text: ':    ', cls: '' },
        { text: '"moufaddalamine26@gmail.com"', cls: 'code-string' },
        { text: ',\n', cls: '' },
        { text: '    stack', cls: 'code-prop' },
        { text: ':    [', cls: '' },
        { text: '"React"', cls: 'code-string' },
        { text: ', ', cls: '' },
        { text: '"Laravel"', cls: 'code-string' },
        { text: ', ', cls: '' },
        { text: '"MySQL"', cls: 'code-string' },
        { text: '],\n', cls: '' },
        { text: '    status', cls: 'code-prop' },
        { text: ':   ', cls: '' },
        { text: '"Open to work"', cls: 'code-string' },
        { text: '\n};', cls: '' }
    ];

    // Create cursor element
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    codeBlock.appendChild(cursor);

    let segmentIndex = 0;
    let charIndex = 0;
    let started = false;

    function typeNext() {
        if (segmentIndex >= codeLines.length) {
            // Done typing, keep cursor blinking
            return;
        }

        const segment = codeLines[segmentIndex];
        const char = segment.text[charIndex];

        if (charIndex === 0 && segment.cls) {
            // Start a new colored span
            const span = document.createElement('span');
            span.className = segment.cls;
            span.setAttribute('data-segment', segmentIndex);
            codeBlock.insertBefore(span, cursor);
        }

        // Append character
        if (segment.cls) {
            const span = codeBlock.querySelector(`[data-segment="${segmentIndex}"]`);
            if (span) span.textContent += char;
        } else {
            const textNode = document.createTextNode(char);
            codeBlock.insertBefore(textNode, cursor);
        }

        charIndex++;

        if (charIndex >= segment.text.length) {
            segmentIndex++;
            charIndex = 0;
        }

        // Speed: faster for spaces/symbols, slower for letters
        const delay = char === '\n' ? 80 : (char === ' ' ? 20 : 35);
        setTimeout(typeNext, delay);
    }

    // Start typewriter when section comes into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !started) {
                started = true;
                setTimeout(typeNext, 400);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(document.getElementById('snapshot'));
}

/* ═══════════════════════════════════
   THEME COLOR SWITCHER
   ═══════════════════════════════════ */
function initThemeSwitcher() {
    const dots = document.querySelectorAll('.theme-dot');
    if (!dots.length) return;

    const themeColors = {
        red: {
            accent: '#FF334B',
            hover: '#FF5266',
            dim: 'rgba(255, 51, 75, 0.1)',
            glow: 'rgba(255, 51, 75, 0.18)'
        },
        green: {
            accent: '#00E87B',
            hover: '#00FF8C',
            dim: 'rgba(0, 232, 123, 0.1)',
            glow: 'rgba(0, 232, 123, 0.18)'
        },
        cyan: {
            accent: '#00D2FF',
            hover: '#3BE0FF',
            dim: 'rgba(0, 210, 255, 0.1)',
            glow: 'rgba(0, 210, 255, 0.18)'
        },
        purple: {
            accent: '#A855F7',
            hover: '#C084FC',
            dim: 'rgba(168, 85, 247, 0.1)',
            glow: 'rgba(168, 85, 247, 0.18)'
        }
    };

    function applyTheme(colorKey) {
        const theme = themeColors[colorKey];
        if (!theme) return;

        const root = document.documentElement;
        root.style.setProperty('--accent', theme.accent);
        root.style.setProperty('--accent-hover', theme.hover);
        root.style.setProperty('--accent-dim', theme.dim);
        root.style.setProperty('--accent-glow', theme.glow);

        dots.forEach(dot => {
            if (dot.getAttribute('data-color') === colorKey) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        localStorage.setItem('portfolio-theme', colorKey);
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const color = dot.getAttribute('data-color');
            applyTheme(color);
        });
    });

    // Restore saved theme or default to red
    const savedTheme = localStorage.getItem('portfolio-theme') || 'red';
    applyTheme(savedTheme);
}

/* ═══════════════════════════════════
   CONTACT FORM
   ═══════════════════════════════════ */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('form-submit-btn');
    if (!form || !feedback || !submitBtn) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            feedback.className = 'form-feedback error';
            feedback.textContent = 'Veuillez remplir tous les champs obligatoires.';
            return;
        }

        // Button loading state
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span>Envoi en cours...</span> <i class='bx bx-loader-alt bx-spin'></i>`;
        submitBtn.disabled = true;

        const mailtoFallback = () => {
            const mailtoUrl = `mailto:moufaddalamine26@gmail.com?subject=${encodeURIComponent('[Portfolio Amine] ' + subject)}&body=${encodeURIComponent("Nom: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
            window.location.href = mailtoUrl;
            feedback.className = 'form-feedback success';
            feedback.innerHTML = `Ouverture de votre messagerie pour envoyer votre message directement à Amine...`;
            submitBtn.innerHTML = `<span>Ouvrir dans Gmail / Mail</span> <i class='bx bx-envelope'></i>`;
        };

        fetch('https://formsubmit.co/ajax/828f8a3ed920d2a9b523dc37d3e6492f', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                _subject: `🎯 Nouveau contact Portfolio — ${name} (${subject})`,
                _template: 'table',
                _captcha: 'false',
                _replyto: email,
                _autoresponse: `Bonjour ${name},\n\nMerci d'avoir pris le temps de me contacter via mon portfolio !\nJ'ai bien reçu votre message concernant : "${subject}".\n\nJe reviendrai vers vous dans les plus brefs délais pour en discuter.\n\nBien cordialement,\nAmine Moufaddal\nDéveloppeur Full-Stack — Casablanca, Maroc\nLinkedIn : https://www.linkedin.com/in/amine-moufaddal-0236a4419/\nGitHub : https://github.com/MOUFADDAL-AMINE`,
                "Nom complet": name,
                "Email de contact": email,
                "Type de projet / Sujet": subject,
                "Message du visiteur": message,
                "Date": new Date().toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' })
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success === 'true' || data.success === true) {
                feedback.className = 'form-feedback success';
                feedback.innerHTML = `<strong>Merci ${escapeHTML(name)} !</strong> Votre message a bien été envoyé directement à Amine. Une réponse vous sera envoyée sur <em>${escapeHTML(email)}</em>.`;
                submitBtn.innerHTML = `<span>Message Envoyé !</span> <i class='bx bx-check'></i>`;
                form.reset();
            } else if (data.message && data.message.toLowerCase().includes('activation')) {
                feedback.className = 'form-feedback success';
                feedback.innerHTML = `<strong>Presque prêt !</strong> FormSubmit a envoyé un email d'activation à <em>moufaddalamine26@gmail.com</em>. Veuillez cliquer sur le lien dans le <strong>tout dernier email reçu</strong>.<br><br>👉 Ou cliquez ici pour <a href="#" id="direct-mail-link" style="color:var(--accent);text-decoration:underline;font-weight:600;">envoyer directement via votre boîte mail</a>.`;
                submitBtn.innerHTML = `<span>Vérifiez vos emails</span> <i class='bx bx-envelope'></i>`;
                
                const directLink = document.getElementById('direct-mail-link');
                if (directLink) {
                    directLink.addEventListener('click', (e) => {
                        e.preventDefault();
                        mailtoFallback();
                    });
                }
            } else {
                mailtoFallback();
            }
        })
        .catch(err => {
            mailtoFallback();
        })
        .finally(() => {
            setTimeout(() => {
                submitBtn.innerHTML = originalBtnHTML;
                submitBtn.disabled = false;
            }, 6000);
        });
    });

    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
}
