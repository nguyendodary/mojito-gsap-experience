/* ==========================================================
   MOJITO COCKTAILS  —  main.js
   GSAP 3 + ScrollTrigger + ScrollToPlugin
   ========================================================== */
;(function () {
  'use strict'

  /* ── register plugins ────────────────────────────────── */
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)
  gsap.config({ nullTargetWarn: false })

  /* ── constants ───────────────────────────────────────── */
  const NAV_H = 76
  const isFinePointer = window.matchMedia('(pointer: fine)').matches

  /* ========================================================
     CUSTOM CURSOR
     ======================================================== */
  const dot  = document.querySelector('.cursor-dot')
  const ring = document.querySelector('.cursor-ring')

  if (dot && ring && isFinePointer) {
    let mx = 0, my = 0, rx = 0, ry = 0

    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY })
    gsap.ticker.add(() => {
      rx += (mx - rx) * 0.14
      ry += (my - ry) * 0.14
      dot.style.transform  = `translate(${mx - 4}px, ${my - 4}px)`
      ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`
    })

    const hovSel = 'a,button,.card,.art-item,input,textarea,select'
    document.querySelectorAll(hovSel).forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('hovering'))
      el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'))
    })
  }

  /* ========================================================
     LOADER
     ======================================================== */
  const loader    = document.getElementById('loader')
  const loaderTl  = gsap.timeline()

  loaderTl
    .from('.loader-letter', { scale: 0, opacity: 0, duration: .6, ease: 'back.out(2)' })
    .from('.loader-ring',   { scale: 0, opacity: 0, duration: .4 }, 0)
    .to('.loader-label',    { opacity: 1, duration: .4 }, .3)

  // fade loader out → start site
  gsap.delayedCall(2.2, () => {
    gsap.to(loader, {
      opacity: 0,
      duration: .7,
      ease: 'power2.inOut',
      onComplete () {
        loader.style.display = 'none'
        heroIn()
        initScroll()
      }
    })
  })

  /* ========================================================
     NAVBAR
     ======================================================== */
  const navbar   = document.getElementById('navbar')
  const burger   = document.querySelector('.hamburger')
  const navLinks = document.querySelector('.nav-links')

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50)
  })

  burger?.addEventListener('click', () => {
    burger.classList.toggle('open')
    navLinks.classList.toggle('open')
  })

  /* smooth scroll every internal link */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href')
      if (!id || id === '#') return
      const target = document.querySelector(id)
      if (!target) return
      e.preventDefault()
      gsap.to(window, { scrollTo: { y: target, offsetY: NAV_H }, duration: 1, ease: 'power3.inOut' })
      burger?.classList.remove('open')
      navLinks?.classList.remove('open')
    })
  })

  /* active link highlighting */
  const secs = document.querySelectorAll('section[id]')
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 160
    secs.forEach(s => {
      const a = document.querySelector(`.nav-links a[href="#${s.id}"]`)
      if (!a) return
      a.classList.toggle('active', y >= s.offsetTop && y < s.offsetTop + s.offsetHeight)
    })
  })

  /* ========================================================
     HERO — entrance timeline
     ======================================================== */
  function heroIn () {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl
      .to('.hero-eyebrow',  { opacity: 1, y: 0, duration: .7 }, .1)
      .to('.hero-line',     { opacity: 1, y: 0, duration: .9, stagger: .14 }, .25)
      .to('.hero-desc',     { opacity: 1, y: 0, duration: .7 }, .7)
      .to('.hero-btns',     { opacity: 1, y: 0, duration: .6 }, .9)
      .to('.hero-scroll',   { opacity: 1, duration: .5 }, 1.1)
  }

  /* ========================================================
     HERO CANVAS PARTICLES
     ======================================================== */
  ;(function () {
    const cvs = document.getElementById('hero-canvas')
    if (!cvs) return
    const ctx = cvs.getContext('2d')
    let W, H
    const dots = []
    const N = 55

    function sz () { W = cvs.width = cvs.offsetWidth; H = cvs.height = cvs.offsetHeight }
    sz(); window.addEventListener('resize', sz)

    for (let i = 0; i < N; i++) dots.push({
      x: Math.random() * 3000,
      y: Math.random() * 2000,
      r: Math.random() * 2 + .4,
      vx: (Math.random() - .5) * .25,
      vy: (Math.random() - .5) * .25,
      o: Math.random() * .4 + .08
    })

    ;(function draw () {
      ctx.clearRect(0, 0, W, H)
      for (const d of dots) {
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(168,255,120,${d.o})`
        ctx.fill()
        d.x += d.vx; d.y += d.vy
        if (d.x < 0 || d.x > W) d.vx *= -1
        if (d.y < 0 || d.y > H) d.vy *= -1
      }
      requestAnimationFrame(draw)
    })()
  })()

  /* ========================================================
     HERO — scroll parallax
     ======================================================== */
  gsap.to('.hero-gradient', {
    scale: 1.18, filter: 'brightness(.12) saturate(.4)',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 }
  })
  gsap.to('.hero-content', {
    y: -110, opacity: 0,
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 }
  })
  gsap.to('.hero-scroll', {
    opacity: 0,
    scrollTrigger: { trigger: '#hero', start: '8% top', end: '28% top', scrub: true }
  })

  /* ========================================================
     SPLIT-TEXT helper
     ======================================================== */
  function splitChars (sel) {
    document.querySelectorAll(sel).forEach(el => {
      if (el.dataset.spl) return
      el.dataset.spl = '1'
      const chars = el.textContent.split('')
      el.innerHTML = ''
      chars.forEach(c => {
        const s = document.createElement('span')
        s.className = 'char'
        s.textContent = c === ' ' ? '\u00A0' : c
        el.appendChild(s)
      })
    })
  }
  splitChars('.split-text')

  /* ========================================================
     SCROLL ANIMATIONS
     ======================================================== */
  function initScroll () {

    /* --- split text reveal --- */
    document.querySelectorAll('.split-text').forEach(el => {
      gsap.to(el.querySelectorAll('.char'), {
        opacity: 1, y: 0, rotateX: 0,
        stagger: .018, duration: .55, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      })
    })

    /* --- cocktail cards stagger --- */
    gsap.to('.card', {
      opacity: 1, y: 0,
      stagger: .1, duration: .75, ease: 'power3.out',
      scrollTrigger: { trigger: '.cocktails-grid', start: 'top 80%', toggleActions: 'play none none none' }
    })

    /* --- about section --- */
    const aboutTl = gsap.timeline({
      scrollTrigger: { trigger: '#about', start: 'top 70%', toggleActions: 'play none none none' }
    })
    aboutTl
      .from('.about-img-wrap', { x: -50, opacity: 0, duration: .9, ease: 'power3.out' })
      .from('.about-orb', { scale: 0, opacity: 0, duration: .5 }, .25)
      .from('.about-copy p', { y: 25, opacity: 0, stagger: .12, duration: .55 }, .4)
      .from('.stat', { y: 18, opacity: 0, stagger: .08, duration: .45 }, .7)

    /* --- counters --- */
    document.querySelectorAll('.stat-num').forEach(el => {
      const target = parseInt(el.dataset.count, 10)
      gsap.to(el, {
        innerText: target, duration: 2, ease: 'power2.out', snap: { innerText: 1 },
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      })
    })

    /* --- art gallery stagger --- */
    gsap.to('.art-item', {
      opacity: 1, y: 0,
      stagger: .08, duration: .65, ease: 'power3.out',
      scrollTrigger: { trigger: '.art-grid', start: 'top 80%', toggleActions: 'play none none none' }
    })

    /* --- art parallax --- */
    document.querySelectorAll('.art-item img').forEach(img => {
      gsap.to(img, {
        y: -28,
        scrollTrigger: { trigger: img.closest('.art-item'), start: 'top bottom', end: 'bottom top', scrub: 1 }
      })
    })

    /* --- contact section --- */
    const conTl = gsap.timeline({
      scrollTrigger: { trigger: '#contact', start: 'top 70%', toggleActions: 'play none none none' }
    })
    conTl
      .from('.contact-info .section-tag',   { x: -25, opacity: 0, duration: .55 })
      .from('.contact-info .section-title',  { x: -25, opacity: 0, duration: .55 }, .12)
      .from('.contact-desc',                 { y: 18, opacity: 0, duration: .45 }, .25)
      .from('.contact-row',                  { x: -16, opacity: 0, stagger: .08, duration: .35 }, .35)
      .from('.field',                        { y: 18, opacity: 0, stagger: .08, duration: .45 }, .45)
      .from('.contact-form .btn',            { y: 18, opacity: 0, duration: .45 }, .75)

    /* --- section headers (generic) --- */
    document.querySelectorAll('.section-head').forEach(h => {
      if (h.closest('#about') || h.closest('#contact')) return
      gsap.from(h.children, {
        y: 35, opacity: 0, stagger: .12, duration: .7, ease: 'power3.out',
        scrollTrigger: { trigger: h, start: 'top 85%', toggleActions: 'play none none none' }
      })
    })
  }

  /* ========================================================
     CARD 3-D TILT
     ======================================================== */
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - .5
      const y = (e.clientY - r.top)  / r.height - .5
      gsap.to(card, { rotateY: x * 10, rotateX: -y * 10, transformPerspective: 800, duration: .35, ease: 'power2.out' })
    })
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateY: 0, rotateX: 0, duration: .55, ease: 'elastic.out(1,.5)' })
    })
  })

  /* ========================================================
     FORM
     ======================================================== */
  const form = document.getElementById('contact-form')
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault()
      const btn     = form.querySelector('.btn')
      const oldHTML = btn.innerHTML
      btn.innerHTML = '<span>Sent! ✓</span>'
      btn.style.pointerEvents = 'none'
      gsap.fromTo(btn, { scale: .95 }, { scale: 1, duration: .3, ease: 'back.out(2)' })
      setTimeout(() => { btn.innerHTML = oldHTML; btn.style.pointerEvents = ''; form.reset() }, 2400)
    })
  }

})()
