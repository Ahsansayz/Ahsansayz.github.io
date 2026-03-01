/* ═══════════════════════════════════════════════════════
   script.js — Bioinformatics Portfolio
   Features: DNA Canvas, Navbar scroll, AOS, Skill bars
═══════════════════════════════════════════════════════ */

/* ─────────────────────────────
   1. DNA HELIX CANVAS ANIMATION
───────────────────────────────*/
(function () {
    const canvas = document.getElementById('dnaCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H, animId;
    const STRAND_COUNT = 3;
    const BASE_PAIRS = 22;
    const COLORS = {
        strand1: '#64FFDA',
        strand2: '#57CBFF',
        base: 'rgba(100,255,218,0.35)',
        node1: 'rgba(100,255,218,0.7)',
        node2: 'rgba(87,203,255,0.7)',
        glow: 'rgba(100,255,218,0.08)',
    };

    function resize() {
        W = canvas.width = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    }

    function drawHelix(offsetX, speed, opacity) {
        const cx = offsetX;
        const amplitude = 80;
        const wavelength = H / 2.5;
        const t = performance.now() * speed;

        ctx.save();
        ctx.globalAlpha = opacity;

        // Draw base-pair connectors
        for (let i = 0; i < BASE_PAIRS * 3; i++) {
            const progress = i / (BASE_PAIRS * 3);
            const y = progress * H;
            const phase = (y / wavelength) * Math.PI * 2 + t;
            const x1 = cx + Math.sin(phase) * amplitude;
            const x2 = cx + Math.sin(phase + Math.PI) * amplitude;

            const pairProgress = (Math.sin(phase) + 1) / 2;
            ctx.globalAlpha = opacity * (0.25 + 0.4 * pairProgress);
            ctx.beginPath();
            ctx.moveTo(x1, y);
            ctx.lineTo(x2, y);
            ctx.strokeStyle = COLORS.base;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Nodes at intervals
            if (i % 3 === 0) {
                ctx.globalAlpha = opacity * 0.75;
                ctx.beginPath();
                ctx.arc(x1, y, 3, 0, Math.PI * 2);
                ctx.fillStyle = COLORS.node1;
                ctx.fill();

                ctx.beginPath();
                ctx.arc(x2, y, 3, 0, Math.PI * 2);
                ctx.fillStyle = COLORS.node2;
                ctx.fill();
            }
        }

        // Strand 1
        ctx.globalAlpha = opacity * 0.8;
        ctx.beginPath();
        for (let y = 0; y <= H; y += 2) {
            const phase = (y / wavelength) * Math.PI * 2 + t;
            const x = cx + Math.sin(phase) * amplitude;
            if (y === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = COLORS.strand1;
        ctx.lineWidth = 2;
        ctx.shadowColor = COLORS.strand1;
        ctx.shadowBlur = 8;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Strand 2
        ctx.beginPath();
        for (let y = 0; y <= H; y += 2) {
            const phase = (y / wavelength) * Math.PI * 2 + t;
            const x = cx + Math.sin(phase + Math.PI) * amplitude;
            if (y === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = COLORS.strand2;
        ctx.lineWidth = 2;
        ctx.shadowColor = COLORS.strand2;
        ctx.shadowBlur = 8;
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.restore();
    }

    function drawParticles(t) {
        // Floating particles
        for (let i = 0; i < 18; i++) {
            const px = ((i * 137.5) % W);
            const speed = 0.00008 + (i % 5) * 0.00002;
            const py = (H + ((t * speed * H + i * 80) % (H + 80))) % (H + 80) - 40;
            const size = 1 + (i % 3) * 0.8;
            const alpha = 0.15 + (i % 4) * 0.07;
            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(100,255,218,${alpha})`;
            ctx.fill();
        }
    }

    function render() {
        ctx.clearRect(0, 0, W, H);
        const t = performance.now();

        // Glow fog
        const grad = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.6);
        grad.addColorStop(0, 'rgba(100,255,218,0.03)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Draw helices
        const positions = [W * 0.18, W * 0.5, W * 0.82];
        const speeds = [0.00025, 0.0003, 0.00022];
        const opacities = [0.55, 0.7, 0.5];

        positions.forEach((x, i) => drawHelix(x, speeds[i], opacities[i]));
        drawParticles(t);

        animId = requestAnimationFrame(render);
    }

    window.addEventListener('resize', () => { resize(); });
    resize();
    render();
})();


/* ─────────────────────────────
   2. NAVBAR SCROLL EFFECT
───────────────────────────────*/
(function () {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    function onScroll() {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();


/* ─────────────────────────────
   3. HAMBURGER MENU
───────────────────────────────*/
(function () {
    const btn = document.getElementById('hamburger');
    const links = document.getElementById('navLinks');
    if (!btn || !links) return;

    btn.addEventListener('click', () => {
        links.classList.toggle('open');
        btn.setAttribute('aria-expanded', links.classList.contains('open'));
    });

    // Close on link click
    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => links.classList.remove('open'));
    });
})();


/* ─────────────────────────────
   4. SCROLL ANIMATIONS (AOS-like)
───────────────────────────────*/
(function () {
    const elements = document.querySelectorAll('[data-aos]');
    if (!elements.length) return;

    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                    io.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    elements.forEach(el => io.observe(el));
})();


/* ─────────────────────────────
   5. ANIMATED SKILL BARS
───────────────────────────────*/
(function () {
    const bars = document.querySelectorAll('.skill-bar-fill');
    if (!bars.length) return;

    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const targetWidth = bar.getAttribute('data-width') + '%';
                    // Delay slightly for stagger
                    setTimeout(() => {
                        bar.style.width = targetWidth;
                    }, 200 + Array.from(bars).indexOf(bar) * 80);
                    io.unobserve(bar);
                }
            });
        },
        { threshold: 0.2 }
    );

    bars.forEach(bar => io.observe(bar));
})();


/* ─────────────────────────────
   6. ACTIVE NAV HIGHLIGHT
───────────────────────────────*/
(function () {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function onScroll() {
        let currentId = '';
        sections.forEach(sec => {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom > 100) {
                currentId = sec.id;
            }
        });
        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === '#' + currentId) {
                link.style.color = 'var(--teal)';
            }
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
})();


/* ─────────────────────────────
   7. SMOOTH SECTION ENTRANCE — Hero
───────────────────────────────*/
(function () {
    const heroContent = document.querySelector('.hero-content');
    if (!heroContent) return;
    // Trigger on load with small delay
    setTimeout(() => {
        heroContent.classList.add('aos-animate');
    }, 200);
})();


/* ─────────────────────────────
   8. CV DOWNLOAD PLACEHOLDER
───────────────────────────────*/
(function () {
    const cvBtns = document.querySelectorAll('#cvDownload, .btn-cv-dl');
    cvBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const orig = btn.textContent;
            btn.textContent = 'CV Not Uploaded Yet';
            setTimeout(() => { btn.textContent = orig; }, 2500);
        });
    });
})();


/* ─────────────────────────────
   9. RESEARCH CARD MAGNETIC TILT
───────────────────────────────*/
(function () {
    const cards = document.querySelectorAll('.project-card, .research-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / (rect.width / 2);
            const dy = (e.clientY - cy) / (rect.height / 2);
            card.style.transform = `translateY(-6px) rotateY(${dx * 3}deg) rotateX(${-dy * 2}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'transform 0.5s ease';
        });
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.15s ease, border-color 0.3s ease, box-shadow 0.3s ease';
        });
    });
})();
