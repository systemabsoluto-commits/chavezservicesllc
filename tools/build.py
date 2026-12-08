# Genera las páginas del sitio de Chavez Services con encabezado y pie comunes.
import html, os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PHONE = '(405) 421-8512'; TEL = '+14054218512'; WA = '14054218512'
MAPS = 'https://maps.google.com/?cid=16998782862804191773'
FB = 'https://www.facebook.com/Chavezservicesok'

def a(s): return html.escape(s, quote=True)
def L(en, es, tag='span', cls='', extra=''):
    c = f' class="{cls}"' if cls else ''
    return f'<{tag}{c}{extra} data-en="{a(en)}" data-es="{a(es)}">{en}</{tag}>'

NAV = [('services.html', 'Services', 'Servicios'), ('projects.html', 'Projects', 'Proyectos'),
       ('about.html', 'About', 'Nosotros'), ('contact.html', 'Contact', 'Contacto')]

def page(fname, title, desc, body, h_en=None, h_es=None):
    canon = 'https://chavezservicesok.com/' + ('' if fname == 'index.html' else fname)
    nav = '\n      '.join(
        f'<a href="{h}"{" class=\"active\" aria-current=\"page\"" if h == fname else ""} data-en="{en}" data-es="{es}">{en}</a>'
        for h, en, es in NAV)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{a(desc)}">
<link rel="canonical" href="{canon}">
<meta property="og:type" content="website">
<meta property="og:title" content="{a(title)}">
<meta property="og:description" content="{a(desc)}">
<meta property="og:image" content="https://chavezservicesok.com/img/og.jpg">
<meta property="og:url" content="{canon}">
<meta name="theme-color" content="#0a1424">
<link rel="icon" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Inter:wght@300;400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
<script type="application/ld+json">
{{"@context":"https://schema.org","@type":"GeneralContractor","name":"Chavez Services LLC","url":"https://chavezservicesok.com/","telephone":"+1-405-421-8512","email":"contact@chavezservicesok.com","image":"https://chavezservicesok.com/img/og.jpg","logo":"https://chavezservicesok.com/img/logo.webp","address":{{"@type":"PostalAddress","streetAddress":"8408 SW 28th St","addressLocality":"Oklahoma City","addressRegion":"OK","postalCode":"73128","addressCountry":"US"}},"areaServed":"Oklahoma City metro","aggregateRating":{{"@type":"AggregateRating","ratingValue":"5.0","reviewCount":"38"}},"sameAs":["{FB}","{MAPS}"]}}
</script>
<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s){{if(f.fbq)return;n=f.fbq=function(){{n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)}};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1473260381600231');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none" alt=""
src="https://www.facebook.com/tr?id=1473260381600231&ev=PageView&noscript=1"></noscript>
<!-- End Meta Pixel Code -->
</head>
<body>

<header class="site-header">
  <div class="wrap nav">
    <a href="index.html" class="brand" aria-label="Chavez Services LLC, home">
      <img src="img/logo-text-light.png" alt="Chavez Services LLC" width="138" height="46">
    </a>
    <button class="menu-btn" aria-label="Menu" aria-expanded="false">☰</button>
    <nav class="menu">
      {nav}
      <button class="lang" id="lang" aria-label="Cambiar idioma / Change language">ES</button>
      <a class="btn btn-sm" href="tel:{TEL}">{PHONE}</a>
    </nav>
  </div>
</header>

<main>
{body}
</main>

<footer class="footer">
  <div class="wrap foot-grid">
    <div>
      <img src="img/logo-text-light.png" alt="Chavez Services LLC" width="114" height="38">
      {L("Licensed and insured general contractor serving the Oklahoma City metro.", "Contratista general con licencia y seguro en el área de Oklahoma City.", "p")}
      <p class="habla">Se habla español</p>
    </div>
    <div>
      {L("Explore", "Explorar", "h4")}
      <ul>{''.join(f'<li><a href="{h}" data-en="{en}" data-es="{es}">{en}</a></li>' for h, en, es in [('index.html','Home','Inicio')] + NAV)}</ul>
    </div>
    <div>
      {L("Contact", "Contacto", "h4")}
      <ul>
        <li><a href="tel:{TEL}">{PHONE}</a></li>
        <li><a href="https://wa.me/{WA}" target="_blank" rel="noopener">WhatsApp</a></li>
        <li><a href="mailto:contact@chavezservicesok.com">contact@chavezservicesok.com</a></li>
        <li><a href="{FB}" target="_blank" rel="noopener">Facebook</a> · <a href="{MAPS}" target="_blank" rel="noopener">Google</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap foot-bottom"><p>© <span id="y">2026</span> Chavez Services LLC · Oklahoma City, OK</p></div>
</footer>

<div class="floating">
  <a class="fab fab-wa" href="https://wa.me/{WA}?text=Hello%20Chavez%20Services%2C%20I%27d%20like%20an%20estimate." target="_blank" rel="noopener" aria-label="WhatsApp">
    <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.7 1.2 3.1 1.3 3.3 2.3 3.5 5.5 4.9c2 .9 2.8.9 3.9.8.6-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5-.3-.3-.6-.5z"/></svg>
    <span class="fab-tip">WhatsApp</span>
  </a>
  <a class="fab fab-call" href="tel:{TEL}" aria-label="Call {PHONE}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>
    <span class="fab-tip" data-en="Call us" data-es="Llámenos">Call us</span>
  </a>
</div>
<script src="main.js"></script>
</body>
</html>
'''

def page_head(img, eyebrow_en, eyebrow_es, h_en, h_es, sub_en, sub_es):
    return f'''<section class="page-hero">
  <div class="page-hero-bg" style="background-image:url('img/{img}')"></div>
  <div class="wrap page-hero-inner reveal">
    {L(eyebrow_en, eyebrow_es, "p", "eyebrow")}
    {L(h_en, h_es, "h1", "hover-title")}
    {L(sub_en, sub_es, "p", "lead")}
  </div>
</section>'''

# ---------- datos ----------
SERVICES = [
  ('remodeling','shower-tile.webp','Walk-in shower with patterned tile wall','Home remodeling','Remodelación de casas',
   'Kitchens, bathrooms, laundry rooms, drywall, lighting and full interior renovations.',
   'Cocinas, baños, cuartos de lavado, drywall, iluminación y renovaciones interiores completas.',
   ['Kitchen and bathroom remodels','Tile, showers and flooring','Drywall, trim and recessed lighting','Additions and garage conversions'],
   ['Remodelación de cocinas y baños','Azulejo, regaderas y pisos','Drywall, molduras y luces empotradas','Ampliaciones y conversión de garajes']),
  ('concrete','concrete-trowel.webp','Finisher troweling a new concrete driveway','Concrete','Concreto',
   'Driveways, patios, sidewalks, steps, walkways and concrete walls: installation and repair.',
   'Entradas, patios, banquetas, escalones, pasillos y muros de concreto: instalación y reparación.',
   ['Driveways and patio extensions','Sidewalks, steps and walkways','Commercial flatwork and pours','Repair and replacement'],
   ['Entradas y ampliación de patios','Banquetas, escalones y pasillos','Losas y colados comerciales','Reparación y reemplazo']),
  ('fences','fence.webp','New fence with steel posts','Fences','Cercas',
   'Wood and metal fences built to last, with free on-site estimates.',
   'Cercas de madera y metal hechas para durar, con presupuesto gratis en sitio.',
   ['Wood privacy fences','Steel posts and metal fences','Custom designs around trees and slopes','Gates and repairs'],
   ['Cercas de privacidad de madera','Postes de acero y cercas de metal','Diseños a la medida alrededor de árboles y pendientes','Portones y reparaciones']),
  ('trees','tree-climb.webp','Arborist cutting branches high in a tree','Tree services','Servicio de árboles',
   'Tree trimming, removal and storm clean-up, safely done with the right equipment.',
   'Poda, remoción de árboles y limpieza después de tormentas, con el equipo adecuado.',
   ['Trimming and shaping','Tree and limb removal','Storm damage response','Yard and debris clean-up'],
   ['Poda y formación','Remoción de árboles y ramas','Atención de daños por tormenta','Limpieza de patio y escombros']),
  ('painting','plaster-wall.webp','Craftsman applying a plaster wall finish','Painting & finishes','Pintura y acabados',
   'Interior and exterior painting, cabinets, siding, trim and fixture installation.',
   'Pintura interior y exterior, gabinetes, siding, molduras e instalación de lámparas.',
   ['Interior and exterior painting','Cabinet refinishing','Plaster and textured finishes','Siding, gutters and pressure washing'],
   ['Pintura interior y exterior','Repintado de gabinetes','Acabados de yeso y texturas','Siding, canaletas y lavado a presión']),
  ('commercial','framing.webp','Framing a commercial interior wall','Framing & commercial','Estructura y comercial',
   'Framing, welding, sunrooms and build-outs for businesses, hospitals and general contractors.',
   'Estructura, soldadura, cuartos de sol y adecuaciones para negocios, hospitales y contratistas.',
   ['Wood and metal framing','Welding and fabrication','Sunrooms and detached garages','Subcontract work for builders'],
   ['Estructura de madera y metal','Soldadura y fabricación','Cuartos de sol y garajes independientes','Subcontratos para constructoras']),
]

WORK = [  # img, alt, cat, caption en, caption es
  ('house-front.webp','Brick home exterior after full renovation','remodeling','Full exterior renovation','Renovación exterior completa'),
  ('drone-pour.webp','Aerial view of a commercial sidewalk pour','concrete','Commercial sidewalk pour','Colado comercial de banqueta'),
  ('hex-tile.webp','Installing black and white hexagon floor tile','remodeling','Hexagon tile floor','Piso de azulejo hexagonal'),
  ('slide-hospital.webp','Commercial concrete pour at a hospital entrance','concrete','Hospital entrance, OKC','Entrada de hospital, OKC'),
  ('tile-wall.webp','Patterned green and white tile accent wall','remodeling','Accent tile wall','Muro de azulejo decorativo'),
  ('sunroom.webp','Sunroom addition with new windows and siding','commercial','Sunroom rebuild','Reconstrucción de cuarto de sol'),
  ('bath-1.webp','White bathroom vanity remodel','remodeling','Bathroom remodel','Remodelación de baño'),
  ('crew-pour.webp','Crew pouring a front walkway','concrete','Front walkway','Pasillo de entrada'),
  ('driveway-finished.webp','Finished concrete driveway','concrete','Finished driveway','Entrada terminada'),
  ('tile-install.webp','Setting large-format wall tile','remodeling','Large-format tile','Azulejo de gran formato'),
  ('laundry.webp','Laundry room remodel','remodeling','Laundry room','Cuarto de lavado'),
  ('concrete-driveway.webp','Concrete pump placing a residential driveway','concrete','Driveway pour','Colado de entrada'),
  ('sidewalk.webp','New concrete sidewalk','concrete','New sidewalk','Banqueta nueva'),
  ('fence.webp','New fence with steel posts','fences','Fence with steel posts','Cerca con postes de acero'),
  ('tree-climb.webp','Arborist cutting branches high in a tree','trees','Tree trimming','Poda de árboles'),
  ('framing.webp','Framing a commercial interior wall','commercial','Commercial framing','Estructura comercial'),
  ('plaster-wall.webp','Craftsman applying a plaster wall finish','painting','Plaster finish','Acabado de yeso'),
  ('shower-tile.webp','Walk-in shower with patterned tile wall','remodeling','Walk-in shower','Regadera abierta'),
]

REVIEWS = [
  ('Elisha Jahnke','Edmond',"We had some horrible experiences with subpar work. Then we got the recommendation of Chavez Services and we hit the jackpot. The professionalism and attention to detail was by far the best we have had or seen."),
  ('Marco Barroso','',"Edgar and his crew did a superb job in our sunroom. They reused our windows and door, removed the old setup, framed, bricked and insulated the room. Very pleased with the result."),
  ('Joyce Huckabay','Norman',"I had a large tree limb laying on my roof. I got an estimate on Tuesday and the tree limb was gone on Wednesday. The entire crew was professional and efficient and did a great job cleaning up."),
  ('Nikeashia Hines','',"Chavez did an excellent job on remodeling my master bathroom. They made sure I was aware of what was going on at all times, which was greatly appreciated."),
  ('Baylee Loesing','',"I used Chavez Services for a concrete patio extension and it was an incredible experience! They came out within a week and got the project done in a day. Very reasonably priced."),
  ('Luke Carder','',"Chavez Services does so much work for my renovation company! Very professional and does quality work in a timely manner. They always show up on time for everything."),
  ('Clarence Martin','',"Chavez Services LLC built a large detached garage at a reasonable price. Very easy to work with, great service."),
  ('Jae Kang','',"Edgardo is very professional and on time. They made sure they covered and prepped all areas to be painted, and came back to touch up. Pricing is very reasonable."),
  ('Tyron Cosby','',"Professional and dependable, kept me in the loop on my driveway and the whole process. They did an exceptional job."),
  ('Bill H','',"They replaced an 8 foot fence and had to do some extra designs because of a tree, and it looks great."),
]

STARS = '<span class="stars" aria-label="5 stars">★★★★★</span>'

def reviews_block(dark=False):
    items = ''.join(f'''<figure class="review">{STARS}<blockquote>“{r[2]}”</blockquote>
        <figcaption>{r[0]}{(" · " + r[1]) if r[1] else ""} <span>Google</span></figcaption></figure>''' for r in REVIEWS)
    return f'''<section class="section {'dark' if dark else 'alt'}">
  <div class="wrap head-center reveal">
    <p class="rating"><strong>5.0</strong> {STARS} {L("38 reviews on Google", "38 reseñas en Google")}</p>
    {L("What clients say", "Lo que dicen nuestros clientes", "h2", "hover-title")}
  </div>
  <div class="wrap">
    <div class="carousel reviews-car" data-autoplay="6500">
      <div class="car-track">{items}</div>
      <div class="car-ctrl"><button class="car-prev" aria-label="Previous">←</button><div class="car-dots"></div><button class="car-next" aria-label="Next">→</button></div>
    </div>
    <p class="center"><a class="link" href="{MAPS}" target="_blank" rel="noopener" data-en="Read all reviews on Google →" data-es="Lea todas las reseñas en Google →">Read all reviews on Google →</a></p>
  </div>
</section>'''

def cta_band():
    return f'''<section class="cta-band">
  <div class="wrap cta-inner reveal">
    {L("Ready to begin your project?", "¿Listo para comenzar su proyecto?", "h2", "hover-title")}
    <div class="cta-row">
      <a class="btn" href="contact.html" data-en="Request a consultation" data-es="Solicite una consulta">Request a consultation</a>
      <a class="btn btn-ghost" href="https://wa.me/{WA}" target="_blank" rel="noopener" data-en="Message on WhatsApp" data-es="Escríbanos por WhatsApp">Message on WhatsApp</a>
    </div>
  </div>
</section>'''

TRUST = f'''<section class="trust">
  <div class="wrap trust-grid">
    <div><strong>7+</strong>{L("years of experience", "años de experiencia")}</div>
    <div><strong>5.0★</strong>{L("38 Google reviews", "38 reseñas en Google")}</div>
    <div><strong>1&nbsp;yr</strong>{L("workmanship warranty", "de garantía en la mano de obra")}</div>
    <div><strong>Free</strong>{L("consultations", "consultas")}</div>
  </div>
</section>'''

# ---------- HOME ----------
SLIDES = [('slide-house.webp','Renovated brick home in Oklahoma City'),('bath-1.webp','Finished bathroom remodel'),
          ('slide-hospital.webp','Commercial concrete pour at a hospital'),('slide-crew.webp','Crew pouring a walkway'),
          ('slide-sunroom.webp','Sunroom rebuild in progress')]
slides = ''.join(f'<div class="hs{" on" if i == 0 else ""}" role="img" aria-label="{alt}" style="background-image:url(\'img/{f}\')"></div>' for i,(f,alt) in enumerate(SLIDES))
hero = f'''<section class="hero">
  <div class="hero-slides">{slides}</div>
  <div class="hero-shade"></div>
  <div class="wrap hero-inner">
    {L("Oklahoma City · Licensed & insured", "Oklahoma City · Con licencia y seguro", "p", "eyebrow")}
    {L("Craftsmanship that elevates every space", "Artesanía que eleva cada espacio", "h1", "hover-title")}
    {L("Bespoke remodeling, concrete and exterior work for homeowners and businesses who expect more. One dedicated crew, from first walkthrough to final detail.", "Remodelación, concreto y exteriores a la medida para quienes esperan más. Un solo equipo dedicado, desde la primera visita hasta el último detalle.", "p", "lead")}
    <div class="cta-row">
      <a class="btn" href="contact.html" data-en="Request a consultation" data-es="Solicite una consulta">Request a consultation</a>
      <a class="btn btn-ghost" href="tel:{TEL}" data-en="Call {PHONE}" data-es="Llame al {PHONE}">Call {PHONE}</a>
    </div>
    <p class="habla">Se habla español</p>
  </div>
  <div class="hero-dots" aria-hidden="true">{''.join(f'<span{" class=\"on\"" if i==0 else ""}></span>' for i in range(len(SLIDES)))}</div>
</section>'''

svc_tiles = ''.join(f'''<a class="tile reveal" href="services.html#{s[0]}">
      <img src="img/{s[1]}" alt="{s[2]}" loading="lazy">
      <div class="tile-cap">{L(s[3], s[4], "h3")}<span class="tile-more" data-en="Learn more" data-es="Ver más">Learn more</span></div>
    </a>''' for s in SERVICES)

work_slides = ''.join(f'''<figure class="ws"><img src="img/{w[0]}" alt="{w[1]}" loading="lazy"><figcaption>{L(w[3], w[4])}</figcaption></figure>''' for w in WORK[:10])

home_body = f'''{hero}
{TRUST}

<section class="section">
  <div class="wrap split-head reveal">
    <div>{L("Our services", "Nuestros servicios", "p", "eyebrow dark-eb")}{L("What we do", "Lo que hacemos", "h2", "hover-title")}</div>
    <a class="link" href="services.html" data-en="All services →" data-es="Todos los servicios →">All services →</a>
  </div>
  <div class="wrap tiles">{svc_tiles}</div>
</section>

<section class="section dark work">
  <div class="wrap split-head reveal">
    <div>{L("Portfolio", "Portafolio", "p", "eyebrow")}{L("Selected work", "Trabajos seleccionados", "h2", "hover-title")}</div>
    <a class="link" href="projects.html" data-en="View all projects →" data-es="Ver todos los proyectos →">View all projects →</a>
  </div>
  <div class="carousel work-car" data-autoplay="4500">
    <div class="car-track">{work_slides}</div>
    <div class="wrap car-ctrl"><button class="car-prev" aria-label="Previous">←</button><div class="car-dots"></div><button class="car-next" aria-label="Next">→</button></div>
  </div>
</section>

<section class="section">
  <div class="wrap about">
    <div class="about-img reveal"><img src="img/crew-level.webp" alt="Chavez Services crew checking grade with a level" loading="lazy"></div>
    <div class="reveal">
      {L("About us", "Nosotros", "p", "eyebrow dark-eb")}
      {L("A crew that shows up and stands behind its work", "Un equipo que cumple y respalda su trabajo", "h2", "hover-title")}
      {L("For more than seven years, Chavez Services LLC has helped homeowners, businesses and builders across Oklahoma City turn plans into finished projects, on time and with clear pricing.", "Por más de siete años, Chavez Services LLC ha ayudado a dueños de casa, negocios y constructoras en Oklahoma City a convertir sus planes en proyectos terminados, a tiempo y con precios claros.", "p")}
      <a class="btn btn-dark" href="about.html" data-en="Our story" data-es="Nuestra historia">Our story</a>
    </div>
  </div>
</section>

{reviews_block(dark=False)}
{cta_band()}'''

# ---------- SERVICES ----------
svc_rows = ''
for i, s in enumerate(SERVICES):
    lis = ''.join(f'<li data-en="{a(e)}" data-es="{a(x)}">{e}</li>' for e, x in zip(s[7], s[8]))
    svc_rows += f'''<section id="{s[0]}" class="svc-row{' rev' if i % 2 else ''}">
  <div class="wrap svc-grid">
    <div class="svc-img reveal"><img src="img/{s[1]}" alt="{s[2]}" loading="lazy"></div>
    <div class="svc-txt reveal">
      <p class="eyebrow dark-eb">0{i+1}</p>
      {L(s[3], s[4], "h2", "hover-title")}
      {L(s[5], s[6], "p")}
      <ul class="checks">{lis}</ul>
      <a class="btn btn-dark" href="contact.html" data-en="Get a free estimate" data-es="Pida un presupuesto gratis">Get a free estimate</a>
    </div>
  </div>
</section>'''
services_body = page_head('slide-crew.webp', 'Services', 'Servicios', 'Residential & commercial services', 'Servicios residenciales y comerciales',
  'One trusted crew for remodeling, concrete, fences, trees, painting and commercial build-outs across the Oklahoma City metro.',
  'Un solo equipo de confianza para remodelación, concreto, cercas, árboles, pintura y obras comerciales en el área de Oklahoma City.') + svc_rows + cta_band()

# ---------- PROJECTS ----------
CATS = [('all','All','Todos'),('remodeling','Remodeling','Remodelación'),('concrete','Concrete','Concreto'),
        ('commercial','Commercial','Comercial'),('fences','Fences','Cercas'),('trees','Trees','Árboles'),('painting','Painting','Pintura')]
filters = ''.join(f'<button class="flt{" on" if c=="all" else ""}" data-f="{c}" data-en="{en}" data-es="{es}">{en}</button>' for c,en,es in CATS)
grid = ''.join(f'''<figure class="pg" data-cat="{w[2]}"><img src="img/{w[0]}" alt="{w[1]}" loading="lazy"><figcaption>{L(w[3], w[4])}</figcaption></figure>''' for w in WORK)
projects_body = page_head('drone-pour.webp', 'Portfolio', 'Portafolio', 'Selected projects', 'Proyectos seleccionados',
  'Recent work completed by our crew for homeowners, businesses and builders across Oklahoma City.',
  'Trabajos recientes de nuestro equipo para dueños de casa, negocios y constructoras en Oklahoma City.') + f'''
<section class="section">
  <div class="wrap">
    <div class="filters reveal">{filters}</div>
    <div class="pgrid">{grid}</div>
  </div>
</section>''' + cta_band()

# ---------- ABOUT ----------
about_body = page_head('slide-house.webp', 'About us', 'Nosotros', 'Built on trust, finished with care', 'Construido con confianza, terminado con cuidado',
  'A licensed and insured general contractor based in Oklahoma City, led by Edgar Chavez and a dedicated bilingual crew.',
  'Contratista general con licencia y seguro en Oklahoma City, dirigido por Edgar Chavez y un equipo bilingüe dedicado.') + f'''
<section class="section">
  <div class="wrap about">
    <div class="about-img reveal"><img src="img/crew-level.webp" alt="Chavez Services crew checking grade with a level" loading="lazy"></div>
    <div class="reveal">
      {L("Our story", "Nuestra historia", "h2", "hover-title")}
      {L("Chavez Services LLC is a licensed and insured general contractor based in Oklahoma City. For more than seven years we have helped homeowners, businesses and other contractors turn their plans into finished projects.", "Chavez Services LLC es un contratista general con licencia y seguro, con base en Oklahoma City. Por más de siete años hemos ayudado a dueños de casa, negocios y otros contratistas a convertir sus planes en proyectos terminados.", "p")}
      {L("From a bathroom remodel to a hospital entrance pour, our crew shows up on time, keeps you informed and stands behind every job with a one-year workmanship warranty.", "Desde la remodelación de un baño hasta el colado de la entrada de un hospital, nuestro equipo llega a tiempo, lo mantiene informado y respalda cada trabajo con un año de garantía en la mano de obra.", "p")}
    </div>
  </div>
</section>
<section class="section dark">
  <div class="wrap head-center reveal">{L("How we work", "Cómo trabajamos", "h2", "hover-title")}</div>
  <div class="wrap values">
    <div class="value reveal"><span>01</span>{L("Walkthrough", "Visita", "h3")}{L("A free, private consultation at your property to understand the project.", "Una consulta privada y gratuita en su propiedad para entender el proyecto.", "p")}</div>
    <div class="value reveal"><span>02</span>{L("Clear pricing", "Precio claro", "h3")}{L("A written estimate with no surprises, and a schedule you can plan around.", "Un presupuesto por escrito sin sorpresas y un calendario con el que puede planear.", "p")}</div>
    <div class="value reveal"><span>03</span>{L("Craftsmanship", "Calidad", "h3")}{L("Quality materials, a clean job site and constant communication.", "Materiales de calidad, obra limpia y comunicación constante.", "p")}</div>
    <div class="value reveal"><span>04</span>{L("Warranty", "Garantía", "h3")}{L("Every job is backed by a one-year workmanship warranty.", "Cada trabajo está respaldado por un año de garantía en la mano de obra.", "p")}</div>
  </div>
</section>
{TRUST}
{reviews_block(dark=False)}
{cta_band()}'''

# ---------- CONTACT ----------
opts = ''.join(f'<option data-en="{en}" data-es="{es}">{en}</option>' for en, es in [('Home remodeling','Remodelación'),('Concrete','Concreto'),('Fence','Cerca'),('Tree services','Árboles'),('Painting','Pintura'),('Framing / commercial','Estructura / comercial'),('Other','Otro')])
contact_body = page_head('slide-sunroom.webp', 'Contact', 'Contacto', 'Begin your project', 'Comience su proyecto',
  'Share a few details and we will schedule a private walkthrough at your property.',
  'Compártanos algunos detalles y agendamos una visita privada a su propiedad.') + f'''
<section class="section contact">
  <div class="wrap contact-grid">
    <div class="reveal">
      {L("Talk to us", "Hable con nosotros", "h2", "hover-title")}
      {L("Prefer to talk? Call, text, WhatsApp or message us. We answer in English and Spanish.", "¿Prefiere hablar? Llame, mande texto, WhatsApp o escríbanos. Atendemos en inglés y español.", "p")}
      <ul class="contact-list">
        <li>{L("Phone", "Teléfono", "span", "k")}<a href="tel:{TEL}">{PHONE}</a></li>
        <li><span class="k">WhatsApp</span><a href="https://wa.me/{WA}" target="_blank" rel="noopener">{PHONE}</a></li>
        <li>{L("Text", "Texto", "span", "k")}<a href="sms:{TEL}" data-en="Send a message" data-es="Enviar mensaje">Send a message</a></li>
        <li><span class="k">Messenger</span><a href="https://m.me/Chavezservicesok" target="_blank" rel="noopener">Chavez Services LLC</a></li>
        <li><span class="k">Email</span><a href="mailto:contact@chavezservicesok.com">contact@chavezservicesok.com</a></li>
        <li>{L("Area", "Zona", "span", "k")}<a href="{MAPS}" target="_blank" rel="noopener">Oklahoma City metro · Google Maps</a></li>
      </ul>
    </div>
    <form id="quote" class="form reveal">
      <label>{L("Name", "Nombre")}<input name="name" required autocomplete="name"></label>
      <label>{L("Phone", "Teléfono")}<input name="phone" type="tel" required autocomplete="tel"></label>
      <label>{L("Service", "Servicio")}<select name="service">{opts}</select></label>
      <label>{L("Project details", "Detalles del proyecto")}<textarea name="details" rows="4"></textarea></label>
      <button class="btn" type="submit" data-en="Request consultation" data-es="Solicitar consulta">Request consultation</button>
      {L("This opens your email app with the details filled in.", "Se abrirá su correo con los datos ya escritos.", "p", "note")}
    </form>
  </div>
</section>'''

PAGES = [
  ('index.html', 'Chavez Services LLC | Remodeling, Concrete, Fence & Tree Services in Oklahoma City',
   'Licensed and insured general contractor in Oklahoma City. Home remodeling, bathrooms, concrete, fences, painting, welding and tree services. Free estimates. Se habla español.', home_body),
  ('services.html', 'Services | Chavez Services LLC, Oklahoma City',
   'Home remodeling, concrete, fences, tree services, painting, framing and commercial work in Oklahoma City. Free estimates.', services_body),
  ('projects.html', 'Projects | Chavez Services LLC, Oklahoma City',
   'Recent remodeling, concrete, fence and commercial projects by Chavez Services LLC in Oklahoma City.', projects_body),
  ('about.html', 'About | Chavez Services LLC, Oklahoma City',
   'Licensed and insured general contractor in Oklahoma City with 7+ years of experience and 5.0 stars on Google.', about_body),
  ('contact.html', 'Contact | Chavez Services LLC, Oklahoma City',
   'Request a free consultation. Call or WhatsApp (405) 421-8512. Se habla español.', contact_body),
]
for f, t, d, b in PAGES:
    open(os.path.join(OUT, f), 'w').write(page(f, t, d, b))
    print('ok', f)
