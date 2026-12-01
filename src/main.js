// Mobile menu
const menuBtn = document.querySelector('.menu-btn')
const mobileNav = document.querySelector('.mobile-nav')
menuBtn?.addEventListener('click', () => {
  const open = mobileNav.hidden
  mobileNav.hidden = !open
  menuBtn.setAttribute('aria-expanded', String(open))
})

// Sticky quote bar appears after scrolling past the hero
const bar = document.querySelector('.sticky-bar')
const onScroll = () => bar?.classList.toggle('show', window.scrollY > 600)
window.addEventListener('scroll', onScroll, { passive: true })
onScroll()

// Install steps: tabs light up each layer, auto-advancing until clicked
document.querySelectorAll('[data-steps]').forEach((root) => {
  const tabs = [...root.querySelectorAll('.step-tabs button')]
  const keys = tabs.map((t) => t.dataset.key)
  let i = 0
  let timer
  const show = (n) => {
    i = n
    const key = keys[n]
    tabs.forEach((t, j) => t.classList.toggle('on', j === n))
    root.querySelectorAll('.step-text').forEach((el) => el.classList.toggle('on', el.dataset.key === key))
    // Layers build up from the ground: everything up to the current step is lit
    root.querySelectorAll('.layers g[data-layer]').forEach((g) => g.classList.toggle('lit', keys.indexOf(g.dataset.layer) <= n))
  }
  tabs.forEach((t, j) => t.addEventListener('click', () => { clearInterval(timer); show(j) }))
  show(0)
  const start = () => { timer = setInterval(() => show((i + 1) % keys.length), 3500) }
  new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting) start() }, { threshold: 0.4 }).observe(root)
})

// Multi-step quote form
document.querySelectorAll('[data-quote]').forEach((form) => {
  const steps = [...form.querySelectorAll('.step')]
  const bar = form.querySelector('.progress span')
  let n = 0
  const go = (to) => {
    steps[n].classList.remove('is-active')
    n = to
    steps[n].classList.add('is-active')
    bar.style.width = `${((n + 1) / steps.length) * 100}%`
    steps[n].querySelector('input, select')?.focus({ preventScroll: true })
  }
  const valid = () => {
    let ok = true
    steps[n].querySelectorAll('[required]').forEach((el) => {
      const bad = !el.value.trim() || (el.name === 'zip' && !/^\d{5}$/.test(el.value.trim()))
      el.classList.toggle('invalid', bad)
      if (bad) ok = false
    })
    return ok
  }
  form.addEventListener('click', (e) => {
    if (e.target.matches('[data-next]') && valid()) go(n + 1)
    if (e.target.matches('[data-back]')) go(n - 1)
  })
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && n < steps.length - 1) {
      e.preventDefault()
      if (valid()) go(n + 1)
    }
  })
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (!valid()) return
    const data = new FormData(form)
    if (data.get('company')) return // spam honeypot
    const lead = {
      zip: data.get('zip'),
      projects: data.getAll('project'),
      size: data.get('size'),
      timeline: data.get('timeline'),
      name: data.get('name'),
      phone: data.get('phone'),
      email: data.get('email'),
      source: data.get('source'),
      message: data.get('message'),
      page: location.pathname,
    }
    const btn = form.querySelector('[type=submit]')
    btn.disabled = true
    btn.textContent = 'Sending…'
    let sent = false
    try {
      const res = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) })
      sent = res.ok
    } catch {}
    if (!sent) {
      // Until the lead email service is connected, fall back to the customer's email app
      const body = Object.entries(lead).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v || ''}`).join('\n')
      location.href = `mailto:garrettlarsen@peakturfandlandscaping.com?subject=${encodeURIComponent('Free quote request')}&body=${encodeURIComponent(body)}`
    }
    steps.forEach((s) => s.classList.remove('is-active'))
    form.querySelector('.progress').hidden = true
    form.querySelector('.form-done').hidden = false
  })
})

// Before / after sliders
document.querySelectorAll('[data-ba]').forEach((root) => {
  root.querySelectorAll('.ba').forEach((ba) => {
    const range = ba.querySelector('.ba-range')
    range.addEventListener('input', () => ba.style.setProperty('--pos', `${range.value}%`))
  })
  root.querySelectorAll('.ba-tabs button').forEach((btn) => btn.addEventListener('click', () => {
    root.querySelectorAll('.ba-tabs button').forEach((b) => b.classList.toggle('on', b === btn))
    root.querySelectorAll('.ba, .ba-split').forEach((b) => b.classList.toggle('on', b.dataset.key === btn.dataset.key))
  }))
})
