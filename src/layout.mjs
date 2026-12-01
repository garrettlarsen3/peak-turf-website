import { AREAS, SERVICES, SITE } from './data.mjs'

export const img = (name, alt, { cls = '', eager = false, sizes = '(min-width: 900px) 50vw, 100vw' } = {}) =>
  `<img class="${cls}" src="/img/${name}-1600.webp" srcset="/img/${name}-800.webp 800w, /img/${name}-1600.webp 1600w" sizes="${sizes}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const localBusiness = () => ({
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/img/logo.png`,
  image: `${SITE.url}/img/og-image.jpg`,
  telephone: '+1-801-425-3495',
  email: SITE.email,
  priceRange: '$$',
  address: { '@type': 'PostalAddress', addressRegion: 'UT', addressCountry: 'US' },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '18:00' }],
  areaServed: AREAS.flatMap((a) => [
    { '@type': 'AdministrativeArea', name: `${a.county}, Utah` },
    ...a.cities.map((c) => ({ '@type': 'City', name: `${c}, Utah` })),
  ]),
  makesOffer: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.nav } })),
})

const header = (path) => `
<header class="site-header">
  <div class="wrap header-inner">
    <a class="logo" href="/" aria-label="${SITE.name} home"><img src="/img/logo.png" alt="Peak Turf & Landscaping logo" width="150" height="81"></a>
    <nav class="main-nav" aria-label="Main">
      <div class="dd"><a href="/artificial-turf-installation/" class="${path.startsWith('/artificial') ? 'on' : ''}">Services</a>
        <div class="dd-menu">${SERVICES.map((s) => `<a href="/${s.slug}/">${s.nav}</a>`).join('')}</div></div>
      <div class="dd"><a href="/service-areas/" class="${path.startsWith('/service-areas') ? 'on' : ''}">Service Areas</a>
        <div class="dd-menu">${AREAS.map((a) => `<a href="/${a.slug}/">${a.slug === 'st-george' ? 'St. George & Washington County' : a.county}</a>`).join('')}</div></div>
      <a href="/projects/" class="${path === '/projects/' ? 'on' : ''}">Projects</a>
      <a href="/about/" class="${path === '/about/' ? 'on' : ''}">About</a>
    </nav>
    <div class="header-cta">
      <a class="header-phone" href="${SITE.phoneHref}">${SITE.phone}</a>
      <a class="btn btn-gold" href="/free-quote/">Free Quote</a>
    </div>
    <button class="menu-btn" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
  </div>
  <div class="mobile-nav" hidden>
    ${SERVICES.map((s) => `<a href="/${s.slug}/">${s.nav}</a>`).join('')}
    <a href="/service-areas/">Service Areas</a><a href="/projects/">Projects</a><a href="/about/">About</a>
    <a class="btn btn-gold" href="/free-quote/">Get a Free Quote</a>
  </div>
</header>`

const footer = () => `
<section class="cta-band">
  <div class="wrap">
    <p class="eyebrow light">Free · No obligation</p>
    <h2 class="display light">Your best-looking yard <em>starts here.</em></h2>
    <div class="cta-row"><a class="btn btn-gold" href="/free-quote/">Get My Free Quote</a><a class="btn btn-ghost-light" href="${SITE.phoneHref}">Call ${SITE.phone}</a></div>
  </div>
</section>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <img src="/img/logo.png" alt="Peak Turf & Landscaping" width="140" height="76" class="footer-logo">
      <p>Premium artificial turf, putting greens, and low-maintenance landscaping across Utah.</p>
      <p><a href="${SITE.phoneHref}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a><br>${SITE.hours}</p>
    </div>
    <div><h3>Services</h3>${SERVICES.map((s) => `<a href="/${s.slug}/">${s.nav}</a>`).join('')}</div>
    <div><h3>Service Areas</h3>${AREAS.map((a) => `<a href="/${a.slug}/">${a.slug === 'st-george' ? 'St. George & Washington County' : a.county}</a>`).join('')}</div>
    <div><h3>Company</h3><a href="/projects/">Projects</a><a href="/about/">About</a><a href="/free-quote/">Free Quote</a></div>
  </div>
  <div class="wrap footer-base">© ${new Date().getFullYear()} ${SITE.name}. Serving Davis, Salt Lake, Utah &amp; Washington Counties, Utah.</div>
</footer>
<div class="sticky-bar">
  <span class="sticky-text"><strong>Free design consultation</strong> · Davis, Salt Lake, Utah County &amp; St. George</span>
  <a class="btn btn-ghost-light sticky-call" href="${SITE.phoneHref}">Call</a>
  <a class="btn btn-gold" href="/free-quote/">Get My Free Quote</a>
</div>`

export function page({ path, title, description, body, schema = [], ogImage = 'og-image.jpg', crumbs }) {
  const url = `${SITE.url}${path}`
  const breadcrumb = crumbs && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE.url}${c.path}` })),
  }
  const ld = [localBusiness(), ...(breadcrumb ? [breadcrumb] : []), ...schema]
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/img/${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b2f45">
<link rel="icon" href="/img/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500;1,600&family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>
<body>
${header(path)}
<main>
${body}
</main>
${footer()}
<script src="/main.js" defer></script>
</body>
</html>`
}
