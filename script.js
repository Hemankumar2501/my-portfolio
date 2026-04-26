/* ================================================
   HEMANKUMAR C — PORTFOLIO JAVASCRIPT
   Three.js Hero · GSAP Animations · Interactions
   ================================================ */

// ===== CUSTOM CURSOR =====
const ring = document.getElementById('cursorRing');
const dot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top = mouseY + 'px';
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effects
document.querySelectorAll('a, button, .project-card, .skill-category, .challenge-card, .cp-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width = '56px';
    ring.style.height = '56px';
    ring.style.borderColor = 'rgba(212,175,55,0.9)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width = '36px';
    ring.style.height = '36px';
    ring.style.borderColor = 'rgba(212,175,55,0.6)';
  });
});


// ===== THREE.JS HERO SCENE =====
(function initHeroScene() {
  const canvas = document.getElementById('heroCanvas');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Gold wireframe torus knot
  const torusGeo = new THREE.TorusKnotGeometry(1.2, 0.35, 120, 16);
  const torusMat = new THREE.MeshBasicMaterial({
    color: 0xd4af37,
    wireframe: true,
    transparent: true,
    opacity: 0.15
  });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  scene.add(torus);

  // Particles
  const particleCount = 200;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const velocities = [];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    velocities.push({ x: 0, y: Math.random() * 0.005 + 0.002, z: 0 });
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xd4af37,
    size: 0.02,
    transparent: true,
    opacity: 0.6
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Mouse parallax
  let targetRotX = 0, targetRotY = 0;
  document.addEventListener('mousemove', (e) => {
    targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.5;
    targetRotY = (e.clientX / window.innerWidth - 0.5) * 0.5;
  });

  // Animation
  function animateScene() {
    requestAnimationFrame(animateScene);
    torus.rotation.x += 0.002;
    torus.rotation.y += 0.003;
    torus.rotation.x += (targetRotX - torus.rotation.x) * 0.02;
    torus.rotation.y += (targetRotY - torus.rotation.y) * 0.02;

    const pos = particleGeo.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3 + 1] += velocities[i].y;
      if (pos[i * 3 + 1] > 5) pos[i * 3 + 1] = -5;
    }
    particleGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }
  animateScene();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();


// ===== HERO TEXT ANIMATIONS =====
(function heroTextAnimation() {
  const name = 'Hemankumar C';
  const titleEl = document.getElementById('heroTitle');
  let i = 0;

  function typeName() {
    if (i <= name.length) {
      titleEl.innerHTML = name.substring(0, i) + '<span style="color:#d4af37">|</span>';
      i++;
      setTimeout(typeName, 80);
    } else {
      titleEl.innerHTML = name;
    }
  }
  setTimeout(typeName, 600);

  // Role switcher
  const roles = ['AI & Data Science Engineer', 'Machine Learning Enthusiast', 'Python Developer', 'Cloud Computing Explorer'];
  const roleText = document.querySelector('.role-text');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeRole() {
    const current = roles[roleIndex];
    if (!isDeleting) {
      roleText.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        setTimeout(() => { isDeleting = true; typeRole(); }, 2000);
        return;
      }
    } else {
      roleText.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeRole, isDeleting ? 40 : 70);
  }
  setTimeout(typeRole, 1800);

  // Fade in badge, tagline, cta
  setTimeout(() => {
    document.querySelector('.hero-badge').style.opacity = '1';
    document.querySelector('.hero-badge').style.transition = 'opacity 0.8s ease';
  }, 300);
  setTimeout(() => {
    document.querySelector('.hero-tagline').style.opacity = '1';
    document.querySelector('.hero-tagline').style.transition = 'opacity 0.8s ease';
  }, 2000);
  setTimeout(() => {
    document.querySelectorAll('.hero-cta').forEach(cta => {
      cta.style.opacity = '1';
      cta.style.transition = 'all 0.8s ease';
    });
  }, 2400);
})();


// ===== SKILLS CONSTELLATION CANVAS =====
(function initSkillsCanvas() {
  const canvas = document.getElementById('skillsCanvas');
  const ctx = canvas.getContext('2d');

  const skills = [
    { name: 'Python', group: 0, angle: 0 },
    { name: 'SQL', group: 0, angle: Math.PI / 3 },
    { name: 'Machine Learning', group: 1, angle: (2 * Math.PI) / 3 },
    { name: 'Deep Learning', group: 1, angle: Math.PI },
    { name: 'AI', group: 1, angle: (4 * Math.PI) / 3 },
    { name: 'Excel', group: 2, angle: (5 * Math.PI) / 3 },
    { name: 'AWS', group: 2, angle: (11 * Math.PI) / 6 },
    { name: 'Data Analysis', group: 2, angle: Math.PI / 6 }
  ];

  const groupColors = ['rgba(212,175,55,0.9)', 'rgba(245,237,224,0.8)', 'rgba(200,170,50,0.7)'];
  let animProgress = 0;
  let isVisible = false;

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.min(cx, cy) * 0.65;
    const time = Date.now() * 0.001;

    // Central sun
    const sunGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 30 * animProgress);
    sunGrad.addColorStop(0, 'rgba(212,175,55,0.4)');
    sunGrad.addColorStop(1, 'rgba(212,175,55,0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 30 * animProgress, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(212,175,55,0.8)';
    ctx.beginPath();
    ctx.arc(cx, cy, 4 * animProgress, 0, Math.PI * 2);
    ctx.fill();

    // Orbit rings
    for (let r = 1; r <= 3; r++) {
      ctx.strokeStyle = `rgba(212,175,55,${0.06 * animProgress})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * (r / 3) * animProgress, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Skill nodes
    skills.forEach((skill, idx) => {
      const orbitR = radius * ((skill.group + 1) / 3) * animProgress;
      const a = skill.angle + time * 0.15 * (skill.group === 1 ? -1 : 1);
      const x = cx + Math.cos(a) * orbitR;
      const y = cy + Math.sin(a) * orbitR;

      // Connection to center
      ctx.strokeStyle = `rgba(212,175,55,${0.08 * animProgress})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.stroke();

      // Glow
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 20);
      glow.addColorStop(0, `rgba(212,175,55,${0.15 * animProgress})`);
      glow.addColorStop(1, 'rgba(212,175,55,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();

      // Node dot
      ctx.fillStyle = groupColors[skill.group];
      ctx.globalAlpha = animProgress;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Label
      ctx.fillStyle = `rgba(245,237,224,${0.7 * animProgress})`;
      ctx.font = '11px Raleway, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(skill.name, x, y - 14);
    });

    requestAnimationFrame(draw);
  }
  draw();

  // Intersection observer to trigger animation
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !isVisible) {
      isVisible = true;
      animateIn();
    }
  }, { threshold: 0.3 });
  observer.observe(canvas);

  function animateIn() {
    const start = performance.now();
    function step(now) {
      const elapsed = (now - start) / 1200;
      animProgress = Math.min(elapsed, 1);
      if (animProgress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
})();


// ===== GSAP SCROLL ANIMATIONS =====
gsap.registerPlugin(ScrollTrigger);

// Section headers
gsap.utils.toArray('.section-header').forEach(header => {
  gsap.from(header, {
    y: 40, opacity: 0, duration: 0.8,
    scrollTrigger: { trigger: header, start: 'top 80%' }
  });
});

// Dividers
gsap.utils.toArray('.divider').forEach(div => {
  gsap.from(div, {
    scaleX: 0, opacity: 0, duration: 0.6,
    scrollTrigger: { trigger: div, start: 'top 85%' }
  });
});

// About section
gsap.from('.about-text', {
  y: 40, opacity: 0, duration: 0.8,
  scrollTrigger: { trigger: '.about-grid', start: 'top 75%' }
});

// Stat counter animation
gsap.utils.toArray('.stat-number').forEach(num => {
  const target = parseInt(num.dataset.count);
  ScrollTrigger.create({
    trigger: num, start: 'top 85%',
    onEnter: () => {
      gsap.to(num, {
        duration: 1.5, ease: 'power2.out',
        innerText: target,
        snap: { innerText: 1 },
        onUpdate: function() {
          num.textContent = Math.round(parseFloat(num.textContent));
        }
      });
    },
    once: true
  });
});

// Skill categories
gsap.utils.toArray('.skill-category').forEach((card, i) => {
  gsap.from(card, {
    y: 40, opacity: 0, rotation: 2, duration: 0.6,
    delay: i * 0.15,
    scrollTrigger: { trigger: card, start: 'top 85%' }
  });
});

// Project cards
gsap.utils.toArray('.project-card').forEach((card, i) => {
  gsap.from(card, {
    y: 60, opacity: 0, duration: 0.8,
    delay: i * 0.2,
    scrollTrigger: { trigger: card, start: 'top 80%' }
  });
});

// Challenge cards
gsap.utils.toArray('.challenge-card').forEach((card, i) => {
  gsap.from(card, {
    y: 40, opacity: 0, scale: 0.95, duration: 0.6,
    delay: i * 0.1,
    scrollTrigger: { trigger: card, start: 'top 85%' }
  });
});

// CP platform cards
gsap.utils.toArray('.cp-card').forEach((card, i) => {
  gsap.from(card, {
    y: 50, opacity: 0, duration: 0.7,
    delay: i * 0.15,
    scrollTrigger: { trigger: card, start: 'top 85%' }
  });
});

// Timeline items
gsap.utils.toArray('.timeline-item').forEach((item, i) => {
  gsap.from(item, {
    x: -30, opacity: 0, duration: 0.6,
    delay: i * 0.15,
    scrollTrigger: { trigger: item, start: 'top 82%' }
  });
});

// Contact section
gsap.from('.contact-info', {
  x: -40, opacity: 0, duration: 0.8,
  scrollTrigger: { trigger: '.contact-grid', start: 'top 75%' }
});
gsap.from('.contact-form-wrap', {
  x: 40, opacity: 0, duration: 0.8, delay: 0.2,
  scrollTrigger: { trigger: '.contact-grid', start: 'top 75%' }
});

// Section numbers
gsap.utils.toArray('.section-number').forEach(num => {
  gsap.from(num, {
    y: 60, opacity: 0, duration: 1,
    scrollTrigger: { trigger: num, start: 'top 85%' }
  });
});


// ===== NAVIGATION =====
// Side nav active state
const sections = document.querySelectorAll('.hero, .section');
const navDots = document.querySelectorAll('.nav-dot');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 200;
    if (window.scrollY >= top) current = section.id;
  });
  navDots.forEach(dot => {
    dot.classList.remove('active');
    if (dot.dataset.section === current) dot.classList.add('active');
  });

  // Float nav visibility
  const floatNav = document.getElementById('floatNav');
  if (window.scrollY > window.innerHeight * 0.5) {
    floatNav.classList.add('visible');
  } else {
    floatNav.classList.remove('visible');
  }
});

// Smooth scroll for nav
document.querySelectorAll('.nav-dot, .float-nav-links a, .hero-cta').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.innerHTML = '<span>Message Sent ✓</span>';
  btn.style.background = '#d4af37';
  btn.style.color = '#080808';
  setTimeout(() => {
    btn.innerHTML = '<span>Send Message</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    btn.style.background = 'transparent';
    btn.style.color = '#d4af37';
    document.getElementById('contactForm').reset();
  }, 3000);
});


// ===== MAGNETIC HOVER (CTA) =====
document.querySelectorAll('.hero-cta').forEach(cta => {
  cta.addEventListener('mousemove', (e) => {
    const rect = cta.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    cta.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });
  cta.addEventListener('mouseleave', () => {
    cta.style.transform = 'translate(0, 0)';
    cta.style.transition = 'transform 0.4s ease, background 0.4s, color 0.4s, border-color 0.4s, box-shadow 0.4s';
  });
  cta.addEventListener('mouseenter', () => {
    cta.style.transition = 'transform 0.1s ease, background 0.4s, color 0.4s, border-color 0.4s, box-shadow 0.4s';
  });
});
