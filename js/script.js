;(function () {
  'use strict'

  // ===== AOS INIT =====
  AOS.init({
    duration: 800,
    once: true,
    offset: 120,
    easing: 'ease-out-cubic'
  })

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar')
  let lastScroll = 0

  window.addEventListener('scroll', function () {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop

    if (currentScroll > 60) {
      navbar.classList.add('scrolled')
    } else {
      navbar.classList.remove('scrolled')
    }

    lastScroll = currentScroll
  }, { passive: true })

  // ===== MOBILE MENU =====
  const hamburger = document.getElementById('hamburger')
  const navLinks = document.getElementById('navLinks')

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active')
    navLinks.classList.toggle('open')
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : ''
  })

  // Close menu on link click
  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active')
      navLinks.classList.remove('open')
      document.body.style.overflow = ''
    })
  })

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)) {
      hamburger.classList.remove('active')
      navLinks.classList.remove('open')
      document.body.style.overflow = ''
    }
  })

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href')
      if (targetId === '#') return
      const target = document.querySelector(targetId)
      if (target) {
        e.preventDefault()
        const offset = navbar.offsetHeight
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - offset
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        })
      }
    })
  })

})()
