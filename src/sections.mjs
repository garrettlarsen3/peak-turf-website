import { AREAS, FAQ, REVIEWS, SERVICES, SITE, STEPS } from './data.mjs'
import { img } from './layout.mjs'

export const quoteForm = (heading = 'Get your free turf quote') => `
<form class="quote-form" data-quote novalidate>
  <p class="form-title">${heading}</p>
  <div class="progress"><span style="width:25%"></span></div>
  <fieldset class="step is-active" data-step="1">
    <label for="zip">What's your ZIP code?</label>
    <input id="zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" placeholder="e.g. 84037" required>
    <button type="button" class="btn btn-dark btn-block" data-next>Next</button>
  </fieldset>
  <fieldset class="step" data-step="2">
    <legend>What are you looking for?</legend>
    <div class="choices">
      ${['Artificial turf', 'Putting green', 'Replace old turf', 'Landscaping & rock', 'Pavers / hardscape', 'Commercial'].map((c) => `<label class="choice"><input type="checkbox" name="project" value="${c}"><span>${c}</span></label>`).join('')}
    </div>
    <div class="step-nav"><button type="button" class="btn-link" data-back>Back</button><button type="button" class="btn btn-dark" data-next>Next</button></div>
  </fieldset>
  <fieldset class="step" data-step="3">
    <legend>About how big is the area?</legend>
    <div class="choices">
      ${['Under 500 sq ft', '500–1,000 sq ft', '1,000–2,000 sq ft', '2,000+ sq ft', 'Not sure'].map((c) => `<label class="choice"><input type="radio" name="size" value="${c}"><span>${c}</span></label>`).join('')}
    </div>
    <label for="timeline">When are you hoping to start?</label>
    <select id="timeline" name="timeline"><option value="">Choose one</option><option>As soon as possible</option><option>In 1–3 months</option><option>In 3+ months</option><option>Just pricing it out</option></select>
    <div class="step-nav"><button type="button" class="btn-link" data-back>Back</button><button type="button" class="btn btn-dark" data-next>Next</button></div>
  </fieldset>
  <fieldset class="step" data-step="4">
    <legend>Where should we send your quote?</legend>
    <input name="name" autocomplete="name" placeholder="Full name" required>
    <input name="phone" type="tel" autocomplete="tel" placeholder="Phone" required>
    <input name="email" type="email" autocomplete="email" placeholder="Email (optional)">
    <select name="source"><option value="">How did you hear about us?</option><option>Google</option><option>Facebook / Instagram</option><option>Referral</option><option>Saw one of our yards</option><option>Other</option></select>
    <textarea name="message" rows="3" placeholder="Anything else we should know? (optional)"></textarea>
    <input class="hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
    <div class="step-nav"><button type="button" class="btn-link" data-back>Back</button><button type="submit" class="btn btn-gold">Get My Free Quote</button></div>
  </fieldset>
  <div class="form-done" hidden><p class="form-title">Thanks! We got it.</p><p>We'll reach out shortly to set up your free consultation. Need us sooner? Call <a href="${SITE.phoneHref}">${SITE.phone}</a>.</p></div>
  <p class="form-rating"><span class="stars">★★★★★</span> ${SITE.rating} on Google · ${SITE.reviewCount} reviews</p>
  <p class="form-trust"><span>100% free</span><span>No obligation</span><span>No payment required</span></p>
</form>`

export const hero = ({ eyebrow, h1, sub, photo, alt, form = true }) => `
<section class="hero${form ? '' : ' hero-short'}">
  ${img(photo, alt, { cls: 'hero-bg', eager: true, sizes: '100vw' })}
  <div class="hero-shade"></div>
  <div class="wrap hero-inner">
    <div class="hero-copy">
      <p class="eyebrow light">${eyebrow}</p>
      <h1 class="display light">${h1}</h1>
      <p class="hero-sub">${sub}</p>
      ${form ? '' : `<a class="btn btn-gold" href="/free-quote/">Get My Free Quote</a>`}
    </div>
    ${form ? quoteForm() : ''}
  </div>
</section>`

export const trustStrip = () => `
<section class="trust-strip"><div class="wrap">
  <span>Local Utah crew</span><span>Every photo is a real Peak Turf project</span><span>Upfront pricing</span><span>Most installs done in 1–3 days</span>
</div></section>`

export const serviceCards = (title = 'Turf. Greens. <em>The whole yard.</em>', exclude) => `
<section class="section">
  <div class="wrap">
    <p class="eyebrow">What we install</p>
    <h2 class="display">${title}</h2>
    <div class="cards">
      ${SERVICES.filter((s) => s.slug !== exclude).map((s, i) => `
      <a class="card" href="/${s.slug}/">
        ${img(s.img, `${s.name} by Peak Turf & Landscaping in Utah`, { sizes: '(min-width: 900px) 33vw, 100vw' })}
        <div class="card-body"><span class="card-num">0${i + 1}</span><h3>${s.name}</h3><p>${s.blurb}</p><span class="card-link">Get a quote →</span></div>
      </a>`).join('')}
    </div>
  </div>
</section>`

export const installSteps = () => `
<section class="section dark steps-section">
  <div class="wrap">
    <p class="eyebrow light">How we build it</p>
    <h2 class="display light">Built to last. <em>Made to look real.</em></h2>
    <p class="lead light">The difference is what's under your turf. Every Peak Turf yard is built from the ground up, the right way.</p>
    <div class="steps" data-steps>
      <svg class="layers" viewBox="0 0 600 260" role="img" aria-label="Cross-section of a Peak Turf installation">
        <defs><pattern id="blades" width="10" height="44" patternUnits="userSpaceOnUse"><path d="M2 44 C3 26 1 14 3 2 M6 44 C6 30 8 18 7 6 M9 44 C10 32 10 22 9 12" stroke="#7fb35a" stroke-width="2" fill="none"/></pattern></defs>
        <g data-layer="infill"><rect x="0" y="40" width="600" height="18" fill="#cdbb8d"/></g>
        <g data-layer="turf"><rect x="0" y="0" width="600" height="58" fill="url(#blades)"/><rect x="0" y="54" width="600" height="8" fill="#2c3b2a"/></g>
        <g data-layer="compact"><rect x="0" y="62" width="600" height="18" fill="#b7ad9b"/></g>
        <g data-layer="base"><rect x="0" y="80" width="600" height="80" fill="#8f8371"/><g fill="#a49883">${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 97) % 600}" cy="${90 + ((i * 37) % 64)}" r="${2 + (i % 3)}"/>`).join('')}</g></g>
        <g data-layer="grade"><rect x="0" y="160" width="600" height="100" fill="#5e4632"/></g>
      </svg>
      <div class="step-copy">
        <div class="step-tabs" role="tablist">${STEPS.map((s, i) => `<button role="tab" data-key="${s.key}" class="${i === 0 ? 'on' : ''}">${s.label}</button>`).join('')}</div>
        ${STEPS.map((s, i) => `<div class="step-text${i === 0 ? ' on' : ''}" data-key="${s.key}"><span class="step-num">Step ${i + 1}</span><h3>${s.title}</h3><p>${s.text}</p></div>`).join('')}
      </div>
    </div>
  </div>
</section>`

export const process3 = () => `
<section class="section sage">
  <div class="wrap">
    <p class="eyebrow">How to get started</p>
    <h2 class="display">Three simple steps. <em>Zero pressure.</em></h2>
    <div class="three">
      <div class="tile"><span class="num">1</span><h3>Free consultation</h3><p>Fill out the quick form or call. We set up a time that works for you.</p></div>
      <div class="tile"><span class="num">2</span><h3>Design &amp; quote</h3><p>We measure your yard, bring real turf samples to see and feel, and give you a clear, upfront quote.</p></div>
      <div class="tile"><span class="num">3</span><h3>Install day</h3><p>Approve your design and we lock in your date. Most yards are finished in one to three days.</p></div>
    </div>
    <div class="center"><a class="btn btn-gold" href="/free-quote/">Book My Free Consultation</a></div>
  </div>
</section>`

export const difference = () => `
<section class="section">
  <div class="wrap split">
    <div class="split-img">${img('backyard-mountain-sunset', 'Backyard artificial turf with mountain views installed by Peak Turf in Utah')}</div>
    <div>
      <p class="eyebrow">The Peak Turf difference</p>
      <h2 class="display">The best-looking yard <em>on the street.</em></h2>
      <p class="lead">Turf is everywhere in Utah. What sets a Peak Turf yard apart is the work you can't see and the details you can.</p>
      <ul class="checks">
        <li><strong>A base built to last.</strong> Graded to drain and compacted in layers so it stays flat for years.</li>
        <li><strong>Seams you can't find.</strong> Grain matched and hidden, with edges tucked clean against curbing and rock.</li>
        <li><strong>The most realistic turf.</strong> Premium products that look and feel like a real lawn, year-round.</li>
        <li><strong>Care after install.</strong> Maintenance packages that keep your yard looking brand new.</li>
      </ul>
    </div>
  </div>
</section>`

export const gallery = (names, title = 'Recent projects') => `
<section class="section">
  <div class="wrap">
    <p class="eyebrow">Our work</p>
    <h2 class="display">${title}</h2>
    <div class="gallery">${names.map(([n, alt]) => `<figure>${img(n, alt, { sizes: '(min-width: 900px) 33vw, 50vw' })}</figure>`).join('')}</div>
    <div class="center"><a class="btn btn-outline" href="/projects/">See more projects</a></div>
  </div>
</section>`

export const faq = (items = FAQ, title = 'Questions, <em>answered.</em>') => `
<section class="section">
  <div class="wrap narrow">
    <p class="eyebrow">FAQ</p>
    <h2 class="display">${title}</h2>
    <div class="faq">${items.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div>
  </div>
</section>`

export const faqSchema = (items = FAQ) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export const areasSection = () => `
<section class="section sage">
  <div class="wrap">
    <p class="eyebrow">Service areas</p>
    <h2 class="display">Proudly serving <em>Utah.</em></h2>
    <div class="areas">
      ${AREAS.map((a) => `
      <a class="area" href="/${a.slug}/">
        <h3>${a.slug === 'st-george' ? 'St. George &amp; Washington County' : a.county}</h3>
        <p>${a.cities.slice(0, 7).join(' · ')}</p>
        <span class="card-link">Turf in ${a.short} →</span>
      </a>`).join('')}
    </div>
  </div>
</section>`

export const textSplit = ({ eyebrow, title, html, photo, alt, reverse = false, cta = true }) => `
<section class="section">
  <div class="wrap split${reverse ? ' reverse' : ''}">
    <div class="split-img">${img(photo, alt)}</div>
    <div>
      <p class="eyebrow">${eyebrow}</p>
      <h2 class="display">${title}</h2>
      ${html}
      ${cta ? `<a class="btn btn-gold" href="/free-quote/">Get My Free Quote</a>` : ''}
    </div>
  </div>
</section>`

export const reviews = () => `
<section class="section sage reviews-section">
  <div class="wrap">
    <p class="eyebrow">Reviews</p>
    <h2 class="display">Loved by Utah <em>homeowners.</em></h2>
    <p class="rating-line"><span class="stars">★★★★★</span> <strong>${SITE.rating}</strong> on Google from ${SITE.reviewCount} reviews</p>
    <div class="reviews">${REVIEWS.map((r) => `<figure class="review"><span class="stars">★★★★★</span><blockquote>“${r.text}”</blockquote><figcaption>${r.name} · Google review</figcaption></figure>`).join('')}</div>
  </div>
</section>`

const BEFORE_AFTER = [
  { key: 'green', label: 'Backyard putting green', ratio: '16/10' },
  { key: 'commercial', label: 'Commercial park strip', ratio: '3/4' },
  { key: 'frontyard', label: 'Front yard makeover', ratio: '4/3', split: true },
]
export const beforeAfter = (only) => {
  const items = only ? BEFORE_AFTER.filter((b) => b.key === only) : BEFORE_AFTER
  return `
<section class="section ba-section">
  <div class="wrap narrow center">
    <p class="eyebrow">Before &amp; after</p>
    <h2 class="display">See the <em>difference.</em></h2>
    <p class="lead" style="margin:0 auto">Real Peak Turf projects, start to finish.</p>
  </div>
  <div class="wrap ba-wrap" data-ba>
    ${items.map((b, i) => `
    ${b.split ? `
    <div class="ba-split${i ? '' : ' on'}" data-key="${b.key}">
      <figure>${img(`ba-${b.key}-before`, `Before: ${b.label}`, { sizes: '(min-width: 900px) 480px, 100vw' })}<span class="ba-tag ba-tag-b">Before</span></figure>
      <figure>${img(`ba-${b.key}-after`, `After: ${b.label} by Peak Turf`, { sizes: '(min-width: 900px) 480px, 100vw' })}<span class="ba-tag ba-tag-a">After</span></figure>
    </div>` : `
    <div class="ba${i ? '' : ' on'}" data-key="${b.key}" style="--ratio:${b.ratio}">
      ${img(`ba-${b.key}-after`, `After: ${b.label} by Peak Turf`, { cls: 'ba-img', sizes: '(min-width: 900px) 900px, 100vw' })}
      <div class="ba-before">${img(`ba-${b.key}-before`, `Before: ${b.label}`, { cls: 'ba-img', sizes: '(min-width: 900px) 900px, 100vw' })}</div>
      <span class="ba-tag ba-tag-b">Before</span><span class="ba-tag ba-tag-a">After</span>
      <span class="ba-handle" aria-hidden="true"></span>
      <input class="ba-range" type="range" min="0" max="100" value="38" aria-label="Drag to compare before and after">
    </div>`}`).join('')}
    ${items.length > 1 ? `<div class="ba-tabs">${items.map((b, i) => `<button class="${i ? '' : 'on'}" data-key="${b.key}">${b.label}</button>`).join('')}</div>` : ''}
  </div>
</section>`
}
