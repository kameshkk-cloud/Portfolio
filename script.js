// ============================================
//  KAMESH KUMAR M — PREMIUM PORTFOLIO JS
// ============================================

// ===== PARTICLE CANVAS (Mouse-Reactive Constellation) =====
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: null, y: null };

document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
document.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.baseSize = Math.random() * 1.6 + 0.3;
        this.size = this.baseSize;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.35 + 0.08;
        this.hue = Math.random() > 0.7 ? 270 : 187; // Mix cyan and purple
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        if (mouse.x !== null) {
            const dx = this.x - mouse.x, dy = this.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                const force = (120 - dist) / 120;
                this.x += (dx / dist) * force * 2;
                this.y += (dy / dist) * force * 2;
                this.size = this.baseSize + force * 3;
            } else {
                this.size += (this.baseSize - this.size) * 0.06;
            }
        }
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        if (this.hue === 270) {
            ctx.fillStyle = `rgba(167, 139, 250, ${this.opacity})`;
        } else {
            ctx.fillStyle = `rgba(34, 211, 238, ${this.opacity})`;
        }
        ctx.fill();
    }
}

function initParticles() {
    const count = Math.min(90, Math.floor((canvas.width * canvas.height) / 13000));
    particles = [];
    for (let i = 0; i < count; i++) particles.push(new Particle());
}
initParticles();

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 150) * 0.1})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
        if (mouse.x !== null) {
            const dx = particles[i].x - mouse.x, dy = particles[i].y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 200) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(167, 139, 250, ${(1 - dist / 200) * 0.18})`;
                ctx.lineWidth = 0.6;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== CUSTOM CURSOR =====
const cursorEl = document.getElementById('customCursor');
const trailEl = document.getElementById('cursorTrail');
let cx = 0, cy = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
    cx = e.clientX; cy = e.clientY;
    cursorEl.style.left = cx + 'px';
    cursorEl.style.top = cy + 'px';
});

(function trailLoop() {
    tx += (cx - tx) * 0.12;
    ty += (cy - ty) * 0.12;
    trailEl.style.left = tx + 'px';
    trailEl.style.top = ty + 'px';
    requestAnimationFrame(trailLoop);
})();

document.querySelectorAll('a, button, .btn, .skill-tag, .project-showcase, .skill-card, .contact-card, .education-card, .cert-card, .training-card, .training-bullet, .about-info-item, .orbit-dot, .edu-highlights span, .marquee-item').forEach(el => {
    el.addEventListener('mouseenter', () => cursorEl.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursorEl.classList.remove('hovering'));
});

// ===== SCROLL PROGRESS =====
const progressBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
    const pct = (document.documentElement.scrollTop / (document.documentElement.scrollHeight - document.documentElement.clientHeight)) * 100;
    progressBar.style.width = pct + '%';
});

// ===== HEADER =====
const header = document.getElementById('mainHeader');
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 50));

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => { menuToggle.classList.toggle('active'); navLinks.classList.toggle('open'); });
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menuToggle.classList.remove('active'); navLinks.classList.remove('open'); }));

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (t) {
            const headerHeight = header.offsetHeight;
            const targetPosition = t.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
    });
});

// ===== SCROLL REVEAL (with directional support) =====
const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.06, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ===== ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let curr = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 250) curr = s.id; });
    navLinks.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + curr));
});

// ===== TYPEWRITER =====
const twEl = document.getElementById('typewriter');
const phrases = window._portfolioPhrases || ['Cloud Infrastructure.', 'AWS Solutions.', 'CI/CD Pipelines.', 'Linux Servers.', 'DevOps Automation.'];
let pi = 0, ci = 0, deleting = false;

(function typewrite() {
    const phrase = phrases[pi];
    twEl.textContent = deleting ? phrase.substring(0, ci--) : phrase.substring(0, ci++);
    let delay = deleting ? 30 : 65;
    if (!deleting && ci > phrase.length) { delay = 2500; deleting = true; }
    else if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; delay = 500; }
    setTimeout(typewrite, delay);
})();

// ===== HERO BADGE ROTATION =====
const badge = document.getElementById('heroBadgeText');
const roles = ['Open to Cloud & DevOps Roles', 'AWS Cloud Trainee', 'Linux Administrator', 'DevOps Intern @ Besant Technologies', 'Networking Enthusiast'];
let ri = 0;
setInterval(() => {
    ri = (ri + 1) % roles.length;
    const parent = badge.parentElement;
    parent.style.opacity = '0';
    parent.style.transform = 'translateY(-8px)';
    setTimeout(() => {
        badge.textContent = roles[ri];
        parent.style.opacity = '1';
        parent.style.transform = 'translateY(0)';
    }, 300);
}, 3500);

// ===== 3D TILT CARDS =====
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -5;
        const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 5;
        card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
        card.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        setTimeout(() => card.style.transition = '', 600);
    });
    card.addEventListener('mouseenter', () => { card.style.transition = 'none'; });
});

// ===== SPOTLIGHT EFFECT ON CARDS =====
document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty('--spotlight-x', x + 'px');
        card.style.setProperty('--spotlight-y', y + 'px');
        card.style.setProperty('--mouse-x', ((x / r.width) * 100) + '%');
        card.style.setProperty('--mouse-y', ((y / r.height) * 100) + '%');
    });
});

// ===== MAGNETIC BUTTONS =====
document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.2;
        const dy = (e.clientY - r.top - r.height / 2) * 0.2;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0,0)';
    });
});

// ===== SKILL BARS & TIMELINE BARS =====
const barObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const fill = e.target;
            const w = fill.dataset.width;
            if (w) {
                fill.style.setProperty('--target-width', w + '%');
                fill.classList.add('animated');
            }
            barObs.unobserve(fill);
        }
    });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-bar-fill, .timeline-fill').forEach(el => barObs.observe(el));

// ===== HERO STAT COUNTERS =====
const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const el = e.target;
            const target = parseInt(el.dataset.count);
            if (!target) return;
            let curr = 0;
            const duration = 1500;
            const startTime = performance.now();

            function easeOutExpo(t) {
                return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
            }

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = easeOutExpo(progress);
                curr = Math.floor(easedProgress * target);
                el.textContent = curr;
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    el.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
            counterObs.unobserve(el);
        }
    });
}, { threshold: 0.5 });
document.querySelectorAll('.hero-stat-num[data-count]').forEach(el => counterObs.observe(el));

// ===== PARALLAX HERO ELEMENTS =====
const heroContent = document.querySelector('.hero-content');
const heroVisual = document.querySelector('.hero-visual');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = window.innerHeight;

    if (scrollY < heroHeight) {
        const ratio = scrollY / heroHeight;
        if (heroContent) {
            heroContent.style.transform = `translateY(${ratio * 50}px)`;
            heroContent.style.opacity = 1 - ratio * 0.8;
        }
        if (heroVisual) {
            heroVisual.style.transform = `translateY(${ratio * 30}px)`;
            heroVisual.style.opacity = 1 - ratio * 0.6;
        }
    }
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    btn.style.transform = 'scale(1.02)';
    setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
        btn.style.transform = '';
        e.target.reset();
    }, 3000);
});

// ===== SECTION TITLE TEXT SCRAMBLE EFFECT =====
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#_____';
        this.originalText = el.textContent;
        this.done = false;
    }
    scramble() {
        if (this.done) return;
        this.done = true;
        const text = this.originalText;
        let iterations = 0;
        const maxIterations = text.length * 2;

        const interval = setInterval(() => {
            this.el.textContent = text.split('').map((char, i) => {
                if (i < iterations / 2) return text[i];
                return this.chars[Math.floor(Math.random() * this.chars.length)];
            }).join('');

            iterations++;
            if (iterations >= maxIterations) {
                this.el.textContent = text;
                clearInterval(interval);
            }
        }, 25);
    }
}

// Apply text scramble to section titles when they become visible
const scrambleObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const scrambler = new TextScramble(e.target);
            scrambler.scramble();
            scrambleObs.unobserve(e.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.section-title').forEach(el => scrambleObs.observe(el));

// ===== SMOOTH MESH BLOB PARALLAX =====
const meshBlobs = document.querySelectorAll('.mesh-blob');
window.addEventListener('mousemove', e => {
    const mx = (e.clientX / window.innerWidth - 0.5) * 2;
    const my = (e.clientY / window.innerHeight - 0.5) * 2;

    meshBlobs.forEach((blob, i) => {
        const speed = (i + 1) * 8;
        blob.style.transform = `translate(${mx * speed}px, ${my * speed}px)`;
    });
});

console.log('%c🚀 Kamesh Kumar M — Portfolio', 'color: #22d3ee; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with passion & code.', 'color: #94a3b8; font-size: 12px;');
