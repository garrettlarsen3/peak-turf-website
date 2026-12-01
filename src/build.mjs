// Builds the static site into dist/. Run: node src/build.mjs
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { AREAS, FAQ, SERVICES, SITE } from './data.mjs'
import { page } from './layout.mjs'
import { areasSection, difference, faq, faqSchema, gallery, hero, installSteps, process3, quoteForm, reviews, beforeAfter, serviceCards, textSplit, trustStrip } from './sections.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'dist')
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
cpSync(join(root, 'site'), out, { recursive: true })
cpSync(join(root, 'src/styles.css'), join(out, 'styles.css'))
cpSync(join(root, 'src/main.js'), join(out, 'main.js'))

const pages = []
const add = (p) => pages.push(p)
const serviceSchema = (name, description, path) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${SITE.url}${path}`,
  provider: { '@id': `${SITE.url}/#business` },
  areaServed: AREAS.map((a) => ({ '@type': 'AdministrativeArea', name: `${a.county}, Utah` })),
})
const homeGallery = [
  ['fy-stone-estate', 'Luxury front yard artificial turf with curved curbing and rock beds in Utah'],
  ['pg-big-green-wide', 'Custom backyard putting green with five flags installed in Utah'],
  ['backyard-fire-pit-pavers', 'Striped artificial turf with paver fire pit patio'],
  ['front-yard-walkway', 'Curved front yard artificial turf along a walkway'],
  ['estate-turf-strips-lawn', 'Luxury estate backyard with turf lawn and diagonal turf strips'],
  ['paver-turf-patio-dining', 'Patio dining area with turf strips between pavers'],
]

/* ---------- Home ---------- */
add({
  path: '/',
  title: 'Artificial Turf Installation in Utah | Peak Turf & Landscaping',
  description: 'Premium artificial turf, putting greens, and low-maintenance landscaping in Davis, Salt Lake, Utah, and Washington Counties. Built to last. Free quotes.',
  schema: [faqSchema()],
  body: [
    hero({
      eyebrow: 'Davis · Salt Lake · Utah County · St. George',
      h1: 'Artificial turf installation <em>in Utah.</em>',
      sub: 'Premium, realistic turf and putting greens, built the right way from the base up. Green all year. No mowing, no watering.',
      photo: 'hero-front-yard-fall',
      alt: 'Luxury front yard with artificial turf and curbed rock beds installed by Peak Turf in Utah',
    }),
    trustStrip(),
    serviceCards(),
    difference(),
    beforeAfter(),
    installSteps(),
    textSplit({
      eyebrow: 'Who we are',
      title: 'Local, owner-run, <em>detail obsessed.</em>',
      photo: 'owner',
      alt: 'Owner of Peak Turf & Landscaping',
      reverse: true,
      html: `<p class="lead">Peak Turf &amp; Landscaping is a local Utah business built on one idea: do every yard right. We grew up here, we know what Utah weather does to a lawn, and we build every turf install, putting green, and landscape to look great for years, not just on install day.</p><p>From the first walkthrough to the final brush, you work with a small team that cares about the details.</p>`,
    }),
    reviews(),
    process3(),
    gallery(homeGallery),
    areasSection(),
    faq(),
  ].join(''),
})

/* ---------- Services ---------- */
const svc = {
  'artificial-turf-installation': {
    title: 'Artificial Turf Installation in Utah | Peak Turf & Landscaping',
    description: 'Professional artificial turf installation for front yards, backyards, pets, and play areas in Davis, Salt Lake, Utah, and Washington Counties. Free quotes.',
    h1: 'Artificial turf installation, <em>done right.</em>',
    sub: 'Realistic, premium turf for front yards, backyards, pet areas, playgrounds, and pools, installed on a base built to last.',
    photo: 'front-yard-curved-lawn',
    sections: [
      textSplit({
        eyebrow: 'Artificial turf',
        title: 'A yard that looks <em>finished.</em> Every day.',
        photo: 'front-yard-curves',
        alt: 'Curved front yard artificial turf lawn in Utah',
        html: `<p class="lead">Whether you're upgrading a new build or replacing tired grass, Peak Turf installs turf that looks like a well-kept lawn all year round.</p>
<ul class="checks"><li><strong>Front &amp; backyards.</strong> Clean, realistic lawns that frame your home.</li><li><strong>Pets.</strong> Drainage and pet-friendly infill that keep things fresh.</li><li><strong>Play areas &amp; pools.</strong> Soft, durable surfaces for kids and summer.</li><li><strong>Commercial.</strong> Park strips and landscaping for Utah businesses.</li></ul>`,
      }),
      installSteps(),
      beforeAfter(),
      gallery([
        ['fy-stone-estate-curves', 'Curving front lawn artificial turf installation in Utah'],
        ['fy-cul-de-sac-lawn', 'Front yard artificial turf installation in Utah'],
        ['turf-closeup', 'Close-up of realistic artificial turf blades'],
        ['fy-sidewalk-evergreens', 'Front yard turf along a sidewalk'],
        ['by-mountain-lawn-sunset', 'Large backyard turf lawn with mountain view at sunset'],
        ['front-yard-brick-corner', 'Corner lot front yard turf'],
        ['front-yard-boulder-wall', 'Front yard turf with boulder retaining wall'],
        ['commercial-venue-boulders', 'Commercial venue turf lawn with boulder landscaping'],
        ['pool-backyard-turf', 'Backyard turf beside a pool in Utah'],
        ['backyard-curved-lawn-patio', 'Curved backyard turf lawn with patio'],
        ['fy-new-build-curbed', 'New build front yard turf with curbing'],
      ], 'Turf <em>projects</em>'),
      faq(FAQ.filter((_, i) => [0, 1, 2, 3, 4].includes(i))),
    ],
  },
  'putting-greens': {
    title: 'Backyard Putting Green Installation in Utah | Peak Turf',
    description: 'Custom backyard putting greens in Utah with real slopes, true roll, cups, and fringe. Serving Davis, Salt Lake, Utah County, and St. George. Free quotes.',
    h1: 'Custom putting greens, <em>built to roll true.</em>',
    sub: 'Bring the course home. Custom greens shaped to your yard and your game, with a finish that looks like the real thing.',
    photo: 'pg-big-green-wide',
    sections: [
      textSplit({
        eyebrow: 'Putting greens',
        title: 'Your game, <em>at home.</em>',
        photo: 'pg-green-overhead',
        alt: 'Backyard putting green and chipping area in Utah',
        html: `<p class="lead">A custom green makes your yard look incredible, sharpens your short game every day, and turns your backyard into a spot you'll actually use.</p>
<ul class="checks"><li><strong>Real slopes &amp; breaks.</strong> Designed around your space and skill level.</li><li><strong>True roll.</strong> Precise grading and true putting turf set to the speed you want.</li><li><strong>Cups, fringe &amp; chipping.</strong> Finished like a real green, with chipping areas available.</li><li><strong>Zero upkeep.</strong> No mowing, watering, or fertilizing. Ready every day.</li></ul>`,
      }),
      beforeAfter('green'),
      gallery([
        ['pg-big-green-wide', 'Large backyard putting green with five flags and striped turf in Utah'],
        ['pg-chipping-to-green', 'Backyard chipping area leading to a custom putting green'],
        ['pg-green-flags-closeup', 'Custom putting green with fringe collar and flags'],
        ['pg-green-overhead', 'Kidney shaped backyard putting green with five cups'],
        ['putting-green-kidney', 'Backyard putting green with four flags'],
        ['pg-chipping-wide', 'Backyard chipping pad with striped turf leading to the green'],
        ['pg-view-green-pool', 'Backyard putting green beside a pool with valley views'],
        ['pg-mountain-green', 'Backyard putting green with four flags and mountain views'],
        ['pg-green-low-angle', 'Backyard putting green with mountain backdrop'],
        ['pg-mountain-green-wide', 'Putting green with boulders and fringe below the mountains'],
      ], 'Putting green <em>projects</em>'),
      faq(FAQ.filter((_, i) => [5, 1, 4].includes(i))),
    ],
  },
  'turf-replacement': {
    title: 'Artificial Turf Replacement & Repair in Utah | Peak Turf',
    description: 'Old, faded, lumpy, or sinking turf? Peak Turf removes it, rebuilds the base, and installs brand-new premium turf across Utah and St. George. Free quotes.',
    h1: 'Replace your old turf. <em>Built to last this time.</em>',
    sub: 'Dips, low spots, seams showing, or turf that\'s just flat and tired? We fix the problem at the source and start fresh.',
    photo: 'front-yard-walkway',
    sections: [
      textSplit({
        eyebrow: 'Turf replacement',
        title: "It's usually not the turf. <em>It's what's underneath.</em>",
        photo: 'front-yard-white-rock',
        alt: 'Brand new artificial turf replacement in a Utah front yard',
        html: `<p class="lead">When turf develops dips, puddles, or visible seams, the cause is almost always the base. We don't lay new turf on top of the problem.</p>
<ul class="checks"><li><strong>Full removal.</strong> We pull out the old turf and infill.</li><li><strong>Rebuilt base.</strong> Re-graded and compacted in layers so it stays flat and drains right.</li><li><strong>Brand-new turf.</strong> Premium, realistic turf with clean seams and tucked edges.</li></ul>`,
      }),
      installSteps(),
      gallery([
        ['fy-cul-de-sac-lawn', 'Brand new front yard turf'],
        ['fy-sidewalk-evergreens', 'New turf along a sidewalk with evergreens'],
        ['backyard-shade-tree', 'New backyard turf under a shade tree'],
        ['fy-stone-estate-island', 'Front lawn turf with planter island'],
        ['backyard-driveway-lawn', 'Backyard turf lawn beside a driveway'],
        ['by-big-lawn-mountains', 'Large backyard turf lawn'],
      ], 'Fresh turf, <em>done right</em>'),
      faq(FAQ.filter((_, i) => [6, 4, 0].includes(i))),
    ],
  },
  landscaping: {
    title: 'Landscaping & Rock Landscaping in Utah | Peak Turf & Landscaping',
    description: 'Rock landscaping, boulders, curbing, and complete yard designs that pair with artificial turf. Serving Davis, Salt Lake, Utah, and Washington Counties.',
    h1: 'Landscaping that <em>frames your yard.</em>',
    sub: 'Rock beds, boulders, curbing, and plants, designed together with your turf so the whole yard looks finished.',
    photo: 'front-yard-stone-house',
    sections: [
      textSplit({
        eyebrow: 'Landscaping',
        title: 'One crew. <em>The whole yard.</em>',
        photo: 'hero-front-yard-fall',
        alt: 'Front yard landscaping with curbed rock island and artificial turf',
        html: `<p class="lead">Turf looks best with clean borders around it. We design and install the landscaping that ties your yard together.</p>
<ul class="checks"><li><strong>Rock &amp; boulders.</strong> Decorative rock beds and boulder accents.</li><li><strong>Curbing &amp; edging.</strong> Clean lines between turf, rock, and planters.</li><li><strong>Full yard design.</strong> New builds and complete makeovers.</li></ul>`,
      }),
      gallery([
        ['fy-stone-estate-curves', 'Curving turf lawn between curbed rock beds'],
        ['commercial-venue-boulders', 'Boulder retaining wall and plantings framing a turf lawn'],
        ['fy-stone-estate-island', 'Curbed planter island in a turf front lawn'],
        ['by-modern-boulder-wall', 'Boulder wall with turf and rock'],
        ['fy-corner-fall-planter', 'Corner lot with curbed planter island and fall color'],
        ['front-yard-boulder-wall', 'Boulder wall and turf landscaping'],
      ], 'Landscaping <em>projects</em>'),
    ],
  },
  xeriscaping: {
    title: 'Xeriscaping in Utah | Water-Wise Landscaping | Peak Turf',
    description: 'Water-wise xeriscaping for Utah homes: decorative rock, drought-tolerant plants, and artificial turf. Serving Davis, Salt Lake, Utah County, and St. George.',
    h1: 'Xeriscaping, <em>built for Utah.</em>',
    sub: 'Water-wise yards that look clean and intentional, pairing decorative rock and drought-tolerant plants with realistic turf.',
    photo: 'front-yard-white-rock',
    sections: [
      textSplit({
        eyebrow: 'Xeriscaping',
        title: 'Less water. <em>More style.</em>',
        photo: 'front-yard-curved-lawn',
        alt: 'Water-wise front yard with rock beds and artificial turf in Utah',
        html: `<p class="lead">Xeriscaping cuts your outdoor water use and upkeep without giving up curb appeal.</p>
<ul class="checks"><li><strong>Decorative rock.</strong> Clean beds in the colors and sizes you like.</li><li><strong>Drought-tolerant plants.</strong> Chosen for Utah's climate.</li><li><strong>Turf where you want green.</strong> The look of a lawn without the watering.</li></ul>`,
      }),
      gallery([
        ['fy-white-rock-rings', 'White rock tree rings and boulders with turf'],
        ['fy-new-build-curbed', 'New build yard with curbing, rock, and turf'],
        ['by-modern-boulder-wall', 'Boulder wall with rock and turf'],
        ['front-yard-white-rock', 'Front yard with white rock and turf'],
        ['backyard-curved-lawn-patio', 'Backyard turf with rock borders'],
        ['fy-park-strip-tree', 'Front yard turf with rock border around an evergreen'],
      ], 'Water-wise <em>yards</em>'),
    ],
  },
  hardscaping: {
    title: 'Pavers & Hardscaping in Utah | Patios & Walkways | Peak Turf',
    description: 'Paver patios, walkways, fire pit areas, and retaining walls designed to pair with artificial turf. Serving Davis, Salt Lake, Utah, and Washington Counties.',
    h1: 'Pavers &amp; hardscaping, <em>made to pair with turf.</em>',
    sub: 'Patios, walkways, fire pit areas, and retaining walls that turn your yard into a space you actually use.',
    photo: 'paver-turf-strips-walkway',
    sections: [
      textSplit({
        eyebrow: 'Hardscaping',
        title: 'Outdoor living, <em>done right.</em>',
        photo: 'paver-turf-patio-dining',
        alt: 'Patio with turf strips between concrete pavers',
        html: `<p class="lead">Hardscaping and turf go hand in hand. We design them together so every edge lines up clean.</p>
<ul class="checks"><li><strong>Paver patios.</strong> A place to gather, grill, and relax.</li><li><strong>Walkways &amp; stepping stones.</strong> Clean paths through your yard.</li><li><strong>Turf strips between pavers.</strong> A modern, high-end look for patios and walkways.</li><li><strong>Fire pit areas &amp; walls.</strong> Retaining walls and features that finish the space.</li></ul>`,
      }),
      gallery([
        ['paver-turf-strips-walkway', 'Modern concrete paver walkway with turf strips'],
        ['paver-turf-strips-patio', 'Stone patio with turf strips between pavers'],
        ['paver-turf-strips-garden', 'Garden path with paver and turf strip design'],
        ['paver-turf-patio-dining', 'Patio dining area with turf strips between concrete pavers'],
        ['pool-courtyard-turf-loungers', 'Pool courtyard with turf lounge area and turf strip pavers'],
        ['garden-path-sunset', 'Stepping stone garden path with turf strip pavers at sunset'],
        ['estate-turf-strips-lawn', 'Estate backyard with turf lawn and diagonal turf strips between concrete pavers'],
        ['estate-turf-strip-patio', 'Covered patio with diagonal turf strip pattern'],
        ['estate-pool-slide', 'Luxury pool deck with turf strips between concrete pavers'],
        ['paver-turf-patio-sunset', 'Patio with turf strips and planters at sunset'],
        ['pool-backyard-turf', 'Backyard turf and stepping stones beside a pool'],
        ['pool-stepping-stones-turf', 'Concrete stepping stones set in turf beside a pool'],
      ], 'Hardscape <em>projects</em>'),
    ],
  },
}
for (const s of SERVICES) {
  const c = svc[s.slug]
  const path = `/${s.slug}/`
  add({
    path,
    title: c.title,
    description: c.description,
    crumbs: [{ name: s.nav, path }],
    schema: [serviceSchema(s.nav, c.description, path)],
    body: [hero({ eyebrow: 'Serving Davis, Salt Lake, Utah &amp; Washington Counties', h1: c.h1, sub: c.sub, photo: c.photo, alt: `${s.nav} by Peak Turf & Landscaping in Utah` }), trustStrip(), ...c.sections, reviews(), serviceCards('More ways we <em>finish your yard.</em>', s.slug), areasSection(), process3()].join(''),
  })
}

/* ---------- Areas ---------- */
const areaCopy = {
  'davis-county': {
    h1: 'Artificial turf in <em>Davis County.</em>',
    sub: 'Kaysville, Layton, Farmington, Bountiful, Syracuse, and every town in between. Local turf installs built for Davis County yards.',
    intro: `Davis County is home base for Peak Turf. From new builds in Syracuse and West Point to established yards in Bountiful and Farmington, we install premium turf, putting greens, and rock landscaping that hold up to Utah winters and summers alike.`,
    photo: 'hero-front-yard-fall',
    split: 'fy-stone-estate',
    pics: ['fy-stone-estate-curves', 'pg-big-green-wide', 'fy-cul-de-sac-lawn', 'backyard-fire-pit-pavers', 'fy-white-rock-rings', 'commercial-crosswalk-strips'],
  },
  'salt-lake-county': {
    h1: 'Artificial turf in <em>Salt Lake County.</em>',
    sub: 'Salt Lake City, Sandy, Draper, South Jordan, Herriman, and across the valley. Premium turf and putting greens, installed right.',
    intro: `From city lots in Salt Lake City and Millcreek to bigger yards in Draper, Herriman, and South Jordan, Peak Turf installs realistic turf, custom putting greens, and low-maintenance landscaping across the Salt Lake Valley.`,
    photo: 'backyard-mountain-sunset',
    split: 'estate-turf-strips-lawn',
    pics: ['pool-courtyard-pergola', 'by-mountain-lawn-sunset', 'paver-turf-patio-dining', 'pg-view-green-pool', 'backyard-shade-tree', 'fy-park-strip-tree'],
  },
  'utah-county': {
    h1: 'Artificial turf in <em>Utah County.</em>',
    sub: 'Lehi, American Fork, Saratoga Springs, Orem, Provo, and beyond. Turf, putting greens, and landscaping built to last.',
    intro: `Utah County has some of the fastest-growing neighborhoods in the state, and plenty of new-build yards that start as dirt. Peak Turf turns them into finished, low-maintenance yards with premium turf, putting greens, and rock landscaping.`,
    photo: 'pg-big-green-wide',
    split: 'pg-mountain-green',
    pics: ['fy-new-build-curbed', 'by-big-lawn-mountains', 'pg-chipping-wide', 'by-modern-boulder-wall', 'backyard-curved-lawn-patio', 'commercial-venue-boulders'],
  },
  'st-george': {
    h1: 'Artificial turf in <em>St. George.</em>',
    sub: 'St. George, Washington, Hurricane, Santa Clara, and Ivins. Premium turf, putting greens, and turf replacement for Southern Utah.',
    intro: `In St. George, turf is everywhere, so the difference is how it's built. Peak Turf converts leftover grass strips into realistic turf, replaces old turf that's faded, flat, or sinking, and builds custom backyard putting greens across Washington County. We plan every yard around Southern Utah's heat: the right turf, the right infill, and shade where you need it.`,
    photo: 'front-yard-walkway',
    split: 'pool-backyard-turf',
    pics: ['fy-corner-fall-planter', 'pool-stepping-stones-turf', 'pg-green-low-angle', 'estate-pool-slide', 'fy-stone-estate-island', 'front-yard-white-rock'],
  },
}
for (const a of AREAS) {
  const c = areaCopy[a.slug]
  const path = `/${a.slug}/`
  const label = a.slug === 'st-george' ? 'St. George & Washington County' : a.county
  const title = a.slug === 'st-george' ? 'Artificial Turf Installation St. George, UT | Peak Turf & Landscaping' : `Artificial Turf Installation ${a.county}, UT | Peak Turf & Landscaping`
  const description = `Premium artificial turf, putting greens, and landscaping in ${label}: ${a.cities.slice(0, 5).join(', ')} and more. Built to last. Free quotes.`
  add({
    path,
    title,
    description,
    crumbs: [{ name: 'Service Areas', path: '/service-areas/' }, { name: label, path }],
    schema: [serviceSchema(`Artificial turf installation in ${label}`, description, path)],
    body: [
      hero({ eyebrow: label, h1: c.h1, sub: c.sub, photo: c.photo, alt: `Artificial turf installation in ${label}, Utah` }),
      trustStrip(),
      textSplit({
        eyebrow: `Turf in ${a.short}`,
        title: `Local turf pros <em>in ${a.short}.</em>`,
        photo: c.split,
        alt: 'Premium artificial turf project by Peak Turf & Landscaping',
        html: `<p class="lead">${c.intro}</p><h3 class="mini">Cities we serve in ${a.county}</h3><p class="city-list">${a.cities.join(' · ')}</p>`,
      }),
      gallery(c.pics.map((n) => [n, 'Artificial turf project by Peak Turf & Landscaping']), 'Recent <em>projects</em>'),
      serviceCards(`Everything your ${a.short} yard <em>needs.</em>`),
      installSteps(),
      reviews(),
      process3(),
      faq(),
    ].join(''),
  })
}

/* ---------- Hub, projects, about, quote ---------- */
add({
  path: '/service-areas/',
  title: 'Service Areas | Artificial Turf Across Utah | Peak Turf & Landscaping',
  description: 'Peak Turf & Landscaping installs artificial turf and putting greens in Davis, Salt Lake, Utah, and Washington Counties, including St. George.',
  crumbs: [{ name: 'Service Areas', path: '/service-areas/' }],
  body: [hero({ eyebrow: 'Service areas', h1: 'Turf across <em>Utah.</em>', sub: 'From Davis County to St. George, premium turf and putting greens installed right.', photo: 'backyard-mountain-sunset', alt: 'Utah backyard artificial turf with mountain view', form: false }), areasSection(), process3()].join(''),
})
add({
  path: '/projects/',
  title: 'Artificial Turf Projects in Utah | Peak Turf & Landscaping',
  description: 'See real Peak Turf projects: artificial turf front yards, backyards, putting greens, pavers, and commercial turf across Utah.',
  crumbs: [{ name: 'Projects', path: '/projects/' }],
  body: [
    hero({ eyebrow: 'Project gallery', h1: 'Real yards. <em>Real Peak Turf work.</em>', sub: 'Every photo here is a project we installed.', photo: 'front-yard-stone-house', alt: 'Peak Turf front yard project', form: false }),
    gallery([
      ['fy-stone-estate', 'Luxury stone home with artificial turf front lawn'], ['fy-corner-fall-planter', 'Corner lot turf with planter island'], ['fy-sidewalk-evergreens', 'Front yard turf along a sidewalk'], ['pg-big-green-wide', 'Backyard putting green with five flags'], ['fy-stone-estate-curves', 'Curving turf lawn with curbed rock beds'],
      ['pg-chipping-wide', 'Backyard chipping pad and putting green'], ['fy-stone-estate-corner', 'Corner lot turf with landscaped island'], ['pg-chipping-to-green', 'Chipping area and putting green'],
      ['fy-stone-estate-island', 'Front lawn turf with curbed planter island'], ['fy-new-build-curbed', 'New build front yard turf with stamped curbing'], ['pool-turf-modern', 'Modern backyard turf panel beside a pool deck'],
      ['fy-park-strip-tree', 'Front yard turf around a large evergreen'], ['paver-turf-strips-walkway', 'Paver walkway with turf strips'], ['by-modern-boulder-wall', 'Modern backyard turf with boulder retaining wall'],
      ['paver-turf-strips-patio', 'Patio with turf strips between pavers'], ['pool-courtyard-pergola', 'Pool courtyard with turf strips and lounge turf'], ['estate-pool-dusk', 'Estate backyard with pool and turf strip pavers at dusk'],
      ['estate-turf-strips-lawn', 'Estate backyard turf with diagonal turf strips'], ['by-big-lawn-mountains', 'Large backyard turf lawn with mountain views'], ['estate-turf-strip-patio', 'Patio with diagonal turf strips'],
      ['pg-view-green-pool', 'Putting green beside a pool with valley views'], ['pg-green-mountain-vertical', 'Putting green with fringe and mountain view'], ['pg-mountain-green', 'Putting green with mountain views'], ['commercial-crosswalk-strips', 'Commercial turf park strips along a busy road'], ['by-mountain-lawn-sunset', 'Large backyard turf lawn at sunset'], ['by-pool-big-trees', 'Backyard turf by a pool under mature trees'],
      ['fy-cul-de-sac-lawn', 'Front yard turf lawn with mountain view'], ['fy-white-rock-rings', 'Front yard turf with white rock tree rings and boulders'], ['commercial-venue-boulders', 'Commercial event venue lawn with boulder landscaping'], ['commercial-venue-barn', 'Event venue with artificial turf lawn'], ['backyard-shade-tree', 'Backyard turf under a large shade tree'],
      ['backyard-driveway-lawn', 'Backyard turf lawn beside a driveway'], ['pool-stepping-stones-turf', 'Stepping stones set in turf by a pool'],
      ['estate-pool-slide', 'Luxury pool deck with turf strips'], ['pool-backyard-turf', 'Backyard turf beside a pool'], ['backyard-curved-lawn-patio', 'Curved backyard turf lawn with patio'],
      ['paver-turf-patio-dining', 'Patio dining area with turf strips'], ['pool-courtyard-turf-loungers', 'Turf lounge area by the pool'], ['garden-path-sunset', 'Garden path at sunset'], ['hero-front-yard-fall', 'Front yard turf with curbed rock island'],
      ['front-yard-stone-house', 'Stone house front yard turf'], ['pg-green-overhead', 'Kidney shaped putting green'], ['putting-green-chipping', 'Backyard putting green and chipping area'],
      ['backyard-fire-pit-pavers', 'Turf with paver fire pit'], ['front-yard-curved-lawn', 'Curved turf lawn with rock beds'], ['putting-green-kidney', 'Backyard putting green'],
      ['backyard-mountain-sunset', 'Backyard turf at sunset'], ['front-yard-walkway', 'Front yard turf by walkway'], ['backyard-paver-patio', 'Backyard turf with paver patio'],
      ['front-yard-white-rock', 'Front yard turf with white rock tree rings'], ['front-yard-curves', 'Front yard turf curves'], ['putting-green-practice', 'Backyard practice green'],
      ['front-yard-brick-corner', 'Corner lot front yard turf'], ['front-yard-boulder-wall', 'Turf with boulder wall'], ['commercial-turf', 'Commercial turf'],
    ], 'Our <em>work</em>'),
  ].join(''),
})
add({
  path: '/about/',
  title: 'About Peak Turf & Landscaping | Local Utah Turf Installers',
  description: 'Peak Turf & Landscaping is a local Utah company installing premium artificial turf, putting greens, and landscaping in Davis, Salt Lake, Utah, and Washington Counties.',
  crumbs: [{ name: 'About', path: '/about/' }],
  body: [
    hero({ eyebrow: 'About us', h1: 'Local. <em>Detail obsessed.</em>', sub: 'Peak Turf & Landscaping builds yards we\'d be proud to have ourselves.', photo: 'putting-green-kidney', alt: 'Peak Turf putting green project', form: false }),
    textSplit({
      eyebrow: 'Our story',
      title: 'Built in Utah, <em>for Utah yards.</em>',
      photo: 'owner',
      alt: 'Owner of Peak Turf & Landscaping in the Utah mountains',
      html: `<p class="lead">We grew up in Utah and saw firsthand how hard it is to keep a great-looking yard in this climate. Peak Turf &amp; Landscaping was built to give homeowners a clean, finished yard without the constant upkeep.</p><p>We specialize in premium artificial turf, custom putting greens, and the landscaping that ties it all together. Every project is designed around your space and installed with long-term performance as the priority.</p>`,
    }),
    difference(),
    reviews(),
    areasSection(),
  ].join(''),
})
add({
  path: '/free-quote/',
  title: 'Free Artificial Turf Quote | Peak Turf & Landscaping',
  description: 'Get a free, no-obligation quote for artificial turf, putting greens, or landscaping in Davis, Salt Lake, Utah, or Washington County.',
  crumbs: [{ name: 'Free Quote', path: '/free-quote/' }],
  body: `<section class="section quote-page"><div class="wrap split">
    <div>
      <p class="eyebrow">Free · No obligation</p>
      <h1 class="display">Get your free <em>turf quote.</em></h1>
      <p class="lead">Tell us a little about your yard and we'll reach out to set up your free design consultation.</p>
      <ul class="contact-list"><li><span>Call or text</span><a href="${SITE.phoneHref}">${SITE.phone}</a></li><li><span>Email</span><a href="mailto:${SITE.leadEmail}">${SITE.leadEmail}</a></li><li><span>Hours</span>${SITE.hours}</li><li><span>Serving</span>Davis, Salt Lake, Utah &amp; Washington Counties</li></ul>
    </div>
    ${quoteForm('Tell us about your project')}
  </div></section>${process3()}`,
})
add({
  path: '/404.html',
  title: 'Page Not Found | Peak Turf & Landscaping',
  description: 'This page could not be found.',
  body: `<section class="section"><div class="wrap narrow center"><h1 class="display">Page not <em>found.</em></h1><p class="lead">Let's get you back on track.</p><a class="btn btn-gold" href="/">Go home</a></div></section>`,
})

/* ---------- Write ---------- */
for (const p of pages) {
  const file = p.path.endsWith('.html') ? join(out, p.path) : join(out, p.path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(p))
}
const today = new Date().toISOString().slice(0, 10)
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.path.endsWith('.html')).map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`)
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`)
console.log(`Built ${pages.length} pages into dist/`)
