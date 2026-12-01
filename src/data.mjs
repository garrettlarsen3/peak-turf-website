// Business facts and shared content. Only confirmed details go here.

export const SITE = {
  name: 'Peak Turf & Landscaping',
  url: 'https://peakturfandlandscaping.com',
  phone: '801-425-3495',
  phoneHref: 'tel:+18014253495',
  email: 'info@peakturfandlandscaping.com',
  leadEmail: 'garrettlarsen@peakturfandlandscaping.com',
  rating: '5.0',
  reviewCount: 40,
  hours: 'Mon–Fri, 7AM–6PM',
}

export const AREAS = [
  {
    slug: 'davis-county',
    county: 'Davis County',
    short: 'Davis County',
    hub: 'Kaysville',
    cities: ['Kaysville', 'Layton', 'Farmington', 'Fruit Heights', 'Centerville', 'Bountiful', 'Syracuse', 'Clearfield', 'Clinton', 'West Point', 'Woods Cross', 'North Salt Lake', 'South Weber', 'West Bountiful', 'Sunset'],
  },
  {
    slug: 'salt-lake-county',
    county: 'Salt Lake County',
    short: 'Salt Lake',
    hub: 'Salt Lake City',
    cities: ['Salt Lake City', 'Sandy', 'Draper', 'South Jordan', 'West Jordan', 'Herriman', 'Riverton', 'Bluffdale', 'Murray', 'Holladay', 'Cottonwood Heights', 'Millcreek', 'Taylorsville', 'West Valley City'],
  },
  {
    slug: 'utah-county',
    county: 'Utah County',
    short: 'Utah County',
    hub: 'Lehi',
    cities: ['Lehi', 'American Fork', 'Pleasant Grove', 'Highland', 'Alpine', 'Cedar Hills', 'Lindon', 'Orem', 'Provo', 'Saratoga Springs', 'Eagle Mountain', 'Springville', 'Mapleton', 'Spanish Fork'],
  },
  {
    slug: 'st-george',
    county: 'Washington County',
    short: 'St. George',
    hub: 'St. George',
    cities: ['St. George', 'Washington', 'Hurricane', 'Santa Clara', 'Ivins', 'LaVerkin', 'Toquerville', 'Leeds'],
  },
]

export const SERVICES = [
  { slug: 'artificial-turf-installation', name: 'Artificial Turf', nav: 'Artificial Turf Installation', img: 'fy-stone-estate-curves', blurb: 'Realistic, premium turf that stays green all year. Front yards, backyards, pets, and play.' },
  { slug: 'putting-greens', name: 'Putting Greens', nav: 'Putting Greens', img: 'pg-green-overhead', blurb: 'Custom backyard greens with real slopes, true roll, and a finish that looks like a course.' },
  { slug: 'turf-replacement', name: 'Turf Replacement', nav: 'Turf Replacement', img: 'front-yard-walkway', blurb: 'Old, flat, or sinking turf? We rebuild the base and install brand-new turf, done right.' },
  { slug: 'landscaping', name: 'Landscaping & Rock', nav: 'Landscaping', img: 'front-yard-stone-house', blurb: 'Rock beds, boulders, curbing, and full yard designs that frame your turf.' },
  { slug: 'xeriscaping', name: 'Xeriscaping', nav: 'Xeriscaping', img: 'front-yard-white-rock', blurb: 'Water-wise yards built for Utah: decorative rock, drought-tolerant plants, clean lines.' },
  { slug: 'hardscaping', name: 'Pavers & Hardscaping', nav: 'Hardscaping', img: 'paver-turf-strips-patio', blurb: 'Paver patios, walkways, fire pit areas, and retaining walls that pair with turf.' },
]

export const FAQ = [
  {
    q: 'How much does artificial turf installation cost?',
    a: 'Every yard is different. Price depends on square footage, removing the old grass, base work, site access, and the turf you choose. We measure your yard and give you a clear, upfront quote with no obligation.',
  },
  {
    q: 'How long does installation take?',
    a: 'Most residential yards take one to three days, depending on size, access, and any landscaping or pavers included.',
  },
  {
    q: 'Does artificial turf get hot?',
    a: 'In direct summer sun, yes. Any turf does, just like concrete or rock. We help you choose the right turf for your yard, plan around shade and how you use the space, and a quick rinse with the hose cools it down fast.',
  },
  {
    q: 'Is artificial turf good for dogs?',
    a: 'Yes. We build the base so liquids drain straight through, and use pet-friendly turf and infill that help control odor. Cleanup is simple: pick up and rinse.',
  },
  {
    q: 'How long does artificial turf last?',
    a: 'Quality turf installed on a properly built base can last 15 years or more with basic care: blow off debris, rinse now and then, and brush high-traffic spots.',
  },
  {
    q: 'Will a backyard putting green actually roll like a real one?',
    a: 'It will when it is built right. We grade and compact the base precisely, shape real slopes and breaks, and use true putting turf set to the speed you want.',
  },
  {
    q: 'Can you replace my old turf?',
    a: 'Yes. If your turf has dips, low spots, visible seams, or is faded and flat, we remove it, fix the base at the source, and install brand-new turf.',
  },
]

export const STEPS = [
  { key: 'grade', label: 'Grade', title: 'Remove & grade', text: 'We clear out the old grass and soil, then grade the ground so water drains away from your home.' },
  { key: 'base', label: 'Base', title: 'Build the base', text: 'Crushed road base goes down several inches deep. This is the part that decides how long your yard lasts.' },
  { key: 'compact', label: 'Compact', title: 'Compact in layers', text: 'We compact the base in layers with a plate compactor so it stays flat and never sinks or puddles.' },
  { key: 'turf', label: 'Turf', title: 'Install the turf', text: 'Premium turf is laid with the grain matched, seams hidden, and edges tucked clean against curbing and rock.' },
  { key: 'infill', label: 'Infill', title: 'Infill & finish', text: 'Infill is brushed in so the blades stand tall, then we power broom the whole yard for a finished, realistic look.' },
]

// Real Google reviews. Owner's first name swapped for "Peak Turf" / "the team" at Garrett's request.
export const REVIEWS = [
  { name: 'Danny M.', text: "Peak Turf did our backyard and front yard turf! I was worried it was gonna be a cheap job, or that maybe it wasn't gonna be as good as grass. Boy was I wrong! The team put so much intention into the work they do. The wife loves it, the kids love it. I honestly couldn't ask for better service. If you're trying to get turf or any landscape work done, go with these guys!" },
  { name: 'Jose E.', text: "Amazing work and incredible look! If you're looking for efficiency, Peak Turf is it! They put it up quickly early summer, and we've gone through the whole summer and into fall and it still looks great. We get compliments all the time because it looks so real. Our kids love playing in the front yard now! Efficient and quality work!" },
  { name: 'Lance S.', text: "Peak Turf is awesome to work with. They were very knowledgeable and answered all my questions. Their quality of work is top notch. I love how my turf turned out. I can't see any seams and the edges look tight." },
  { name: 'Curtis K.', text: "The Peak Turf team was absolutely awesome to work with. Super quick to respond, had great suggestions and taste that were exactly in line with my vision, and polished everything off with top-tier quality of work. I'd go back to them every time." },
  { name: 'Vicki D.', text: 'Peak Turf was amazing and easy to work with. The team was professional and worked hard. I loved working with them and would highly recommend Peak Turf.' },
  { name: 'Tony', text: 'Peak Turf was great to work with and did a wonderful job on our yard, even when unexpected changes came up. I would highly recommend them.' },
  { name: 'Nathanial', text: "Peak Turf was extremely communicative and urgent with installation! You can tell they have years of experience in the industry. They installed turf in two large sections of my backyard, and before I could even blink the entire thing was done without any holdups. I definitely plan on referring them to friends and family." },
]
