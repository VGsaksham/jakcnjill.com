import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { toys, categories, Toy } from '../data/toys';
import { initMotion8b } from '../lib/motion8b';

const getRandomProducts = (): Toy[] => {
  const shuffled = [...toys].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 8);
};

const SQUAD_PICKS = [
  {
    id: 80,
    age: 'Age 4–12',
    name: 'Electric Jeep',
    img: '/img/jeep/img (49).jpeg',
    w: 1500,
    h: 1500,
    role: 'Cars & Rideables',
    note: '“Remote control, LED headlights & built-in music system.”',
    contain: true
  },
  {
    id: 27,
    age: 'Age 6–12',
    name: 'PL6644 Lamborg',
    img: '/img/bikes/img18.jpg',
    w: 2752,
    h: 2752,
    role: 'Bikes & Rideables',
    note: '“Sports styling, training wheels & battery-powered ride.”',
    contain: true
  },
  {
    id: 102,
    age: 'Age 1–4',
    name: 'Safari Cruz',
    img: '/img/baby/safari_cruz_baby_ride_on.jpg',
    w: 1500,
    h: 1500,
    role: 'Baby Products',
    note: '“Wide wheels and easy-grip steering for toddlers.”',
    contain: true
  },
  {
    id: 25,
    age: 'Age 6–12',
    name: 'Vespa Classic',
    img: '/img/bikes/img13.jpg',
    w: 1500,
    h: 1500,
    role: 'Bikes & Rideables',
    note: '“Classic scooter design with MP3/USB music & LED lights.”',
    contain: true
  },
  {
    id: 132,
    age: '0–6 mos',
    name: 'Roomie Glide',
    img: '/img/test_baby/roomie glide1.png',
    w: 308,
    h: 257,
    role: 'Baby Products',
    note: '“Smooth bedside glide with breathable mesh and adjustable height.”',
    contain: true
  }
];

const TILE_COORDS = [
  { c: 0, r: 0, last: false, alt: 'A boy and girl smiling while building colourful toy block towers together' },
  { c: 1, r: 0, last: false, alt: '' },
  { c: 2, r: 0, last: false, alt: '' },
  { c: 0, r: 1, last: false, alt: '' },
  { c: 1, r: 1, last: false, alt: '' },
  { c: 2, r: 1, last: false, alt: '' },
  { c: 0, r: 2, last: false, alt: '' },
  { c: 1, r: 2, last: false, alt: '' },
  { c: 2, r: 2, last: true, alt: '' }
];

const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Toy[]>(() => getRandomProducts());
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  // Initialize 8B scroll-driven measurement & motion observers on Home
  useEffect(() => {
    const cleanup = initMotion8b({ enableWheel: true });
    return cleanup;
  }, []);

  // Refresh featured products every 10 minutes, matching original behavior
  useEffect(() => {
    const interval = setInterval(() => {
      setFeaturedProducts(getRandomProducts());
    }, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const handleShuffle = () => {
    setFeaturedProducts(getRandomProducts());
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
  };

  const openWhatsAppInquiry = () => {
    const text = `Hi Jakc & Jill Toys! Name: ${contactForm.name || 'Visitor'} (${contactForm.email || 'no email'}). Message: ${contactForm.message || 'Interested in your toys.'}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Helmet>
        <title>Jakc &amp; Jill Toys — Kids Toys, Electric Jeeps, Bikes &amp; Baby Gear in Ludhiana</title>
        <meta
          name="description"
          content="Welcome to Jakc & Jill Toys in Ludhiana, Punjab. Discover 4x4 electric jeeps, kids sports bikes, baby cradles, walkers and more. Open daily 9AM to 9PM."
        />
        <link rel="canonical" href="https://jakcnjill.com/" />
        <meta property="og:title" content="Jakc & Jill Toys — Best Kids Toys Store in Ludhiana, Punjab" />
        <meta
          property="og:description"
          content="Explore electric jeeps, kids bikes, baby gear and educational toys at Jakc & Jill Toys in Ludhiana, Punjab."
        />
        <meta property="og:url" content="https://jakcnjill.com/" />
      </Helmet>

      {/* opening: held screen with shop promise, CTAs and 3x3 photo puzzle */}
      <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
        <div className="op-stage">
          <div className="op-two">
            <div className="op-two__text m-surface-3">
              <svg className="op-two__burst" viewBox="0 0 200 200" aria-hidden="true">
                <polygon
                  fill="currentColor"
                  points="100.0,0.0 117.9,44.8 158.8,19.1 146.9,65.9 195.1,69.1 158.0,100.0 195.1,130.9 146.9,134.1 158.8,180.9 117.9,155.2 100.0,200.0 82.1,155.2 41.2,180.9 53.1,134.1 4.9,130.9 42.0,100.0 4.9,69.1 53.1,65.9 41.2,19.1 82.1,44.8"
                />
              </svg>
              <h1 id="opening-title" className="m-text-3 op-two__title">
                Toys built for big grins and everyday adventures.
              </h1>
              <p className="m-text-4 op-two__lead">
                Jakc &amp; Jill Toys in Ludhiana, Punjab brings together 4×4 electric jeeps, kids sports bikes, baby
                gear, cradles and walkers — ready to explore online or see in person every day from 9 AM to 9 PM.
              </p>
              <div className="op-two__cta">
                <Link className="m-btn" to="/toys">
                  <span className="m-btn__label">
                    <span className="m-btn__text">Browse all toys</span>
                  </span>
                </Link>
                <a className="m-link" href="#contact">
                  Visit Ludhiana store
                </a>
              </div>
            </div>
            <div className="op-board-frame">
              <div className="op-board" data-8b-items data-8b-fixed="9">
                {TILE_COORDS.map((tile, idx) => (
                  <div
                    key={idx}
                    className={`op-tile${tile.last ? ' op-tile--last' : ''}`}
                    style={{ '--c': tile.c, '--r': tile.r } as React.CSSProperties}
                  >
                    <img
                      fetchPriority={idx === 0 ? 'high' : undefined}
                      src="/img/hero-toy.jpg"
                      alt={tile.alt}
                      width={1240}
                      height={698}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* shelves: horizontal scroll shelves linking directly into the filtered React toy catalog */}
      <section id="shelves" data-8b-section="shelves" aria-labelledby="shelves-title">
        <div className="sh-view">
          <header className="sh-head u-wrap">
            <h2 id="shelves-title" className="m-text-3">
              Shelved by how kids love to play
            </h2>
            <p className="m-text-4">
              From remote-control 4×4 jeeps and battery bikes to newborn cradles and toddler walkers — pick a shelf to
              browse our live catalog.
            </p>
          </header>
          <div className="sh-track" data-8b-box="shelves-track@section">
            <ul className="sh-list" data-8b-items data-8b-box="shelves-list@section">
              <li className="sh-item">
                <p className="m-text-7 sh-q">Who&apos;s driving today?</p>
                <p className="sh-kind">
                  <Link to="/toys?category=cars%2Frideables" className="m-badge-2" style={{ textDecoration: 'none' }}>
                    Cars &amp; Rideables
                  </Link>
                </p>
                <p className="m-text sh-ex">4×4 electric jeeps, remote-control SUVs and luxury ride-on cars.</p>
                <figure className="sh-photo img-contain">
                  <img
                    src={encodeURI('/img/jeep/img (49).jpeg')}
                    alt="Black Mercedes-style electric ride-on kids jeep"
                    width={1500}
                    height={1500}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">Ready for two wheels?</p>
                <p className="sh-kind">
                  <Link to="/toys?category=bikes" className="m-badge-3" style={{ textDecoration: 'none' }}>
                    Bikes &amp; Rideables
                  </Link>
                </p>
                <p className="m-text sh-ex">Battery sports bikes, classic scooters and cycles with training wheels.</p>
                <figure className="sh-photo img-contain">
                  <img
                    src="/img/bikes/img18.jpg"
                    alt="Orange sports-style battery-operated kids ride-on bike"
                    width={2752}
                    height={2752}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">Time for a nap or meal?</p>
                <p className="sh-kind">
                  <Link to="/toys?category=baby" className="m-badge" style={{ textDecoration: 'none' }}>
                    Baby Products
                  </Link>
                </p>
                <p className="m-text sh-ex">Co-sleeper bassinets, travel cots, multi-position highchairs and bouncers.</p>
                <figure className="sh-photo img-contain">
                  <img
                    src={encodeURI('/img/baby/royalrise_highchair(1).jpeg')}
                    alt="Multi-position adjustable baby highchair"
                    width={1280}
                    height={1280}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">First wheels indoors?</p>
                <p className="sh-kind">
                  <Link to="/toys?category=baby" className="m-badge-4" style={{ textDecoration: 'none' }}>
                    Toddler Ride-Ons
                  </Link>
                </p>
                <p className="m-text sh-ex">Push ride-on cars, 360° baby walkers and sturdy early-years seats.</p>
                <figure className="sh-photo img-contain">
                  <img
                    src="/img/baby/safari_cruz_baby_ride_on.jpg"
                    alt="Blue and lime toddler safari ride-on car"
                    width={1500}
                    height={1500}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">Lights, horn &amp; music?</p>
                <p className="sh-kind">
                  <Link to="/toys?category=bikes" className="m-badge-2" style={{ textDecoration: 'none' }}>
                    Scooters &amp; LEDs
                  </Link>
                </p>
                <p className="m-text sh-ex">USB music players, glowing wheels and rechargeable battery cruisers.</p>
                <figure className="sh-photo img-contain">
                  <img
                    src="/img/bikes/img13.jpg"
                    alt="Red Vespa-style kids electric scooter"
                    width={1500}
                    height={1500}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">Want to see everything?</p>
                <p className="sh-kind">
                  <Link to="/toys" className="m-badge-3" style={{ textDecoration: 'none' }}>
                    Full Catalog
                  </Link>
                </p>
                <p className="m-text sh-ex">Browse all {toys.length} toys with search, age tags and category filters.</p>
                <figure className="sh-photo img-contain">
                  <img
                    src={encodeURI('/img/jeep/img (51).jpeg')}
                    alt="White off-road electric ride-on jeep with roof lights"
                    width={1500}
                    height={1500}
                    loading="lazy"
                  />
                </figure>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* featured: preserves original Home.tsx dynamic random loading from src/data/toys.ts */}
      <section id="featured" data-8b-section="featured" aria-labelledby="featured-title">
        <div className="u-wrap">
          <header className="ft-head">
            <div>
              <h2 id="featured-title" className="m-text-3">
                Featured from our shelves
              </h2>
              <div className="ft-head-actions">
                <button type="button" className="m-btn-2" onClick={handleShuffle}>
                  <span className="m-btn-2__label">
                    <span className="m-btn-2__text">Shuffle picks</span>
                  </span>
                </button>
                <Link className="m-link" to="/toys">
                  View all {toys.length} toys
                </Link>
              </div>
            </div>
            <p className="m-text-4">
              Eight picks pulled live from our catalog and refreshed automatically every 10 minutes. Click any toy to
              check specs, photos and WhatsApp availability.
            </p>
          </header>

          <div className="ft-grid">
            {featuredProducts.map((product) => {
              const cat = categories.find((c) => c.id === product.category);
              return (
                <article key={product.id} className="ft-card">
                  <div className="ft-card__photo">
                    <img src={encodeURI(product.image)} alt={product.name} loading="lazy" />
                  </div>
                  <div className="ft-card__meta">
                    <span className="m-badge-3">{cat?.name || product.category}</span>
                    <span className="m-text-5">{product.age}</span>
                  </div>
                  <h3 className="m-text-7 ft-card__title">{product.name}</h3>
                  {product.showPrice && (
                    <p className="m-text ft-card__price">Rs. {product.price.toLocaleString()}</p>
                  )}
                  <Link to={`/toy/${product.id}`} className="m-btn-2 ft-card__cta">
                    <span className="m-btn-2__label">
                      <span className="m-btn-2__text">View details</span>
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* squad: 5 notched spotlight cards featuring real products across age groups from toys.ts */}
      <section id="squad" data-8b-section="squad" aria-labelledby="squad-title">
        <header className="sq-head u-wrap">
          <h2 id="squad-title" className="m-text-3">
            Spotlight picks by age
          </h2>
          <p className="m-text-4">
            Five real favourites from our Ludhiana shelves — from newborn bedside gliders to 4×4 electric jeeps and
            sports bikes.
          </p>
        </header>
        <ul className="sq-deck u-wrap" data-8b-items data-8b-fixed="5" data-8b-box="squad-deck">
          {SQUAD_PICKS.map((item) => (
            <li key={item.id} className="sq-card" data-8b-box="squad-card">
              <article className="sq-card__in u-notch">
                <p className="u-notch__tab sq-age m-text-5">{item.age}</p>
                <h3 className="m-text-7 sq-name">
                  <Link to={`/toy/${item.id}`} style={{ textDecoration: 'none' }}>
                    {item.name}
                  </Link>
                </h3>
                <figure className={`sq-photo${item.contain ? ' img-contain' : ''}`}>
                  <img
                    src={encodeURI(item.img)}
                    alt={item.name}
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                  />
                </figure>
                <p className="m-text-5 sq-role">{item.role}</p>
                <p className="m-text-6 sq-verdict">{item.note}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* hospital: in-store care, product guidance and WhatsApp support */}
      <section id="hospital" data-8b-section="hospital" aria-labelledby="hospital-title">
        <div className="ho-grid u-wrap">
          <div className="ho-card m-surface-4">
            <svg className="ho-burst" data-8b-motion="spin" viewBox="0 0 200 200" aria-hidden="true">
              <polygon
                fill="currentColor"
                points="100.0,0.0 117.9,44.8 158.8,19.1 146.9,65.9 195.1,69.1 158.0,100.0 195.1,130.9 146.9,134.1 158.8,180.9 117.9,155.2 100.0,200.0 82.1,155.2 41.2,180.9 53.1,134.1 4.9,130.9 42.0,100.0 4.9,69.1 53.1,65.9 41.2,19.1 82.1,44.8"
              />
            </svg>
            <h2 id="hospital-title" className="m-text-3 ho-title" data-8b-motion="slide">
              In-store help &amp; care counter
            </h2>
            <p className="m-text-4 ho-lead">
              Need help setting up a remote-control jeep, checking a battery charger, or choosing the right size bike?
              Visit our Ludhiana counter any day of the week.
            </p>
            <ul className="ho-tags" aria-label="In-store support services" data-8b-items>
              <li data-8b-motion="tumble" style={{ '--r': '-5deg', '--tumble-rotate-from': '-5deg' } as React.CSSProperties} data-8b-enter="90%">
                <span className="m-badge-3">Battery &amp; charger check</span>
              </li>
              <li data-8b-motion="tumble" style={{ '--r': '4deg', '--tumble-rotate-from': '11deg' } as React.CSSProperties} data-8b-enter="90%">
                <span className="m-badge">Remote pairing help</span>
              </li>
              <li data-8b-motion="tumble" style={{ '--r': '-3deg', '--tumble-rotate-from': '-11deg' } as React.CSSProperties} data-8b-enter="90%">
                <span className="m-badge-2">Safety &amp; age fitting</span>
              </li>
              <li data-8b-motion="tumble" style={{ '--r': '6deg', '--tumble-rotate-from': '17deg' } as React.CSSProperties} data-8b-enter="90%">
                <span className="m-badge-4">In-store product demo</span>
              </li>
              <li data-8b-motion="tumble" style={{ '--r': '-6deg', '--tumble-rotate-from': '-6deg' } as React.CSSProperties} data-8b-enter="90%">
                <span className="m-badge">Ask on WhatsApp</span>
              </li>
            </ul>
            <p className="m-text-6 ho-note">
              Message us on WhatsApp or drop by the store for parts, sizing advice and live availability.
            </p>
          </div>
          <figure className="ho-photo img-contain">
            <img
              src={encodeURI('/img/jeep/img (43).jpeg')}
              alt="Police-themed Mercedes electric 4x4 kids jeep"
              width={1500}
              height={1500}
              loading="lazy"
            />
          </figure>
          <figure className="ho-photo img-contain">
            <img
              src="/img/bikes/img21.jpg"
              alt="Red T3 kids electric sports bike with glowing wheels"
              width={1788}
              height={2000}
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* tinker: four store highlights along the blue ribbon with the rolling orange ball */}
      <section id="tinker" data-8b-section="tinker" aria-labelledby="tinker-title">
        <header className="tk-head u-wrap">
          <h2 id="tinker-title" className="m-text-3">
            Inside Jakc &amp; Jill Toys
          </h2>
          <p className="m-text-4">
            Open Monday to Sunday from 9 AM to 9 PM in Ludhiana — see our electric rideables, kids bikes and baby gear
            up close before you decide.
          </p>
        </header>
        <div className="tk-run u-wrap" data-8b-box="tinker-run">
          <svg className="tk-ribbon" viewBox="-1 0 2 1000" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M0 0 C0 110.2447 -1 90.2002 -1 200.4449 C-1 303.7317 1 284.9522 1 388.239 C1 491.5257 -1 472.7463 -1 576.0331 C-1 679.3198 1 660.5404 1 763.8272 C1 893.7222 0 870.1049 0 1000"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <ol className="tk-list" data-8b-items>
            <li className="tk-session">
              <article className="tk-card u-notch">
                <p className="u-notch__tab tk-date m-text-5">Ages 2–14</p>
                <figure className="tk-photo">
                  <img
                    src="/img/jeep/img35.jpg"
                    alt="KP-906 electric jeep with LED headlights"
                    width={308}
                    height={308}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">4×4 electric jeeps</h3>
                <p className="m-text tk-line">Parental remote control, self-driving mode, LED headlights and music.</p>
              </article>
            </li>
            <li className="tk-session">
              <article className="tk-card u-notch">
                <p className="u-notch__tab tk-date m-text-5">Ages 6–12</p>
                <figure className="tk-photo img-contain">
                  <img
                    src="/img/bikes/img23.jpg"
                    alt="R3 Super red kids battery bike"
                    width={1500}
                    height={1123}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Kids sports bikes</h3>
                <p className="m-text tk-line">Rechargeable battery bikes and classic scooters with sturdy support wheels.</p>
              </article>
            </li>
            <li className="tk-session">
              <article className="tk-card u-notch">
                <p className="u-notch__tab tk-date m-text-5">0–36 mos</p>
                <figure className="tk-photo img-contain">
                  <img
                    src={encodeURI('/img/test_baby/commuter change & snooze - linen gray1.png')}
                    alt="Commuter change and snooze travel cot"
                    width={345}
                    height={360}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Baby cots &amp; strollers</h3>
                <p className="m-text tk-line">Bedside bassinets, travel cots, compact strollers and convertible highchairs.</p>
              </article>
            </li>
            <li className="tk-session">
              <article className="tk-card u-notch">
                <p className="u-notch__tab tk-date m-text-5">Mon – Sun</p>
                <figure className="tk-photo">
                  <img
                    src={encodeURI('/img/baby/babywalker(1).jpeg')}
                    alt="Adjustable 360-degree baby walker"
                    width={1600}
                    height={1600}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Visit or WhatsApp</h3>
                <p className="m-text tk-line">See items in person in Ludhiana or request product photos on WhatsApp.</p>
              </article>
            </li>
          </ol>
          <span className="tk-ball" aria-hidden="true"></span>
        </div>
      </section>

      {/* swap: closer-look lens inspecting toy play details with 3 notes */}
      <section id="swap" data-8b-section="swap" aria-labelledby="swap-title">
        <div className="sw-grid u-wrap">
          <div className="sw-text">
            <h2 id="swap-title" className="m-text-3">
              Safety, quality &amp; a closer look
            </h2>
            <p className="m-text-4">
              Every toy in our Ludhiana store is chosen for safe materials, sturdy construction and clear age
              recommendations — so you know what fits before you buy.
            </p>
            <ul className="sw-rules" aria-label="Store commitments" data-8b-items>
              <li>
                <span className="m-badge-2">Safety checked</span>
              </li>
              <li>
                <span className="m-badge-3">Clear age ranges</span>
              </li>
              <li>
                <span className="m-badge">See in store</span>
              </li>
            </ul>
            <svg
              className="sw-ribbon"
              data-8b-motion="wiggle"
              viewBox="0 0 400 60"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={
                {
                  '--wiggle-stroke-dashoffset-from': '420px',
                  '--wiggle-stroke-dasharray-from': '420.196px',
                  '--wiggle-stroke-dasharray-to': '420.196px'
                } as React.CSSProperties
              }
            >
              <path
                d="M6 30C40 6 70 6 100 30S160 54 200 30 260 6 300 30 360 54 394 30"
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <figure className="sw-figure">
            <div className="sw-frame" style={{ '--lx': 46, '--ly': 58 } as React.CSSProperties}>
              <img
                src="/img/hero-toy.jpg"
                alt="Children building colourful block towers at play"
                width={1240}
                height={698}
                loading="lazy"
              />
              <div className="sw-lens" aria-hidden="true">
                <img src="/img/hero-toy.jpg" alt="" width={1240} height={698} loading="lazy" />
              </div>
            </div>
            <figcaption>
              <ol className="sw-notes" data-8b-items data-8b-fixed="3">
                <li className="m-text" data-x="31" data-y="40">
                  Age guidance on every listing, from 0–6 month bassinets to 2–14 year rideables.
                </li>
                <li className="m-text" data-x="83" data-y="69">
                  Multiple angle photos and zoom previews on every product page before you visit.
                </li>
                <li className="m-text" data-x="46" data-y="58">
                  Direct WhatsApp inquiries with product link and photo prefilled in one tap.
                </li>
              </ol>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* gifts: 3-step guide to picking and ordering gifts via catalog + WhatsApp */}
      <section id="gifts" data-8b-section="gifts" aria-labelledby="gifts-title">
        <div className="gf-card m-surface-2 u-wrap" data-8b-box="gifts-card">
          <svg className="gf-burst" data-8b-box="gifts-burst" viewBox="0 0 200 200" aria-hidden="true">
            <polygon
              fill="currentColor"
              points="100.0,0.0 114.7,35.7 143.4,9.9 141.2,48.4 178.2,37.7 159.5,71.4 197.5,77.7 166.0,100.0 197.5,122.3 159.5,128.6 178.2,162.3 141.2,151.6 143.4,190.1 114.7,164.3 100.0,200.0 85.3,164.3 56.6,190.1 58.8,151.6 21.8,162.3 40.5,128.6 2.5,122.3 34.0,100.0 2.5,77.7 40.5,71.4 21.8,37.7 58.8,48.4 56.6,9.9 85.3,35.7"
            />
          </svg>
          <p className="gf-sticker m-text-5">Ask on WhatsApp · 9AM–9PM</p>
          <div className="gf-text">
            <h2 id="gifts-title" className="m-text-3">
              Finding the right gift made easy
            </h2>
            <p className="m-text-4">
              Browse the full collection by age or category, message our team on WhatsApp for pricing and stock, then
              visit our Ludhiana store.
            </p>
            <ol className="gf-steps" data-8b-items>
              <li>
                <span className="gf-num m-text-7">1</span>
                <p className="m-text">
                  <strong>Browse.</strong> Filter by Cars &amp; Rideables, Bikes, or Baby Products in our catalog.
                </p>
              </li>
              <li>
                <span className="gf-num m-text-7">2</span>
                <p className="m-text">
                  <strong>Message.</strong> Tap &ldquo;Get Product&rdquo; on any toy to send its link directly on
                  WhatsApp.
                </p>
              </li>
              <li>
                <span className="gf-num m-text-7">3</span>
                <p className="m-text">
                  <strong>Visit.</strong> Come see the toy in person in Ludhiana, open Monday to Sunday 9 AM – 9 PM.
                </p>
              </li>
            </ol>
            <Link className="m-btn-2" to="/toys">
              <span className="m-btn-2__label">
                <span className="m-btn-2__text">Explore the catalog</span>
              </span>
            </Link>
          </div>
          <div className="gf-photos">
            <figure className="gf-photo gf-photo--1 img-contain">
              <img
                src="/img/jeep/img36.jpg"
                alt="Mercedes-style red electric ride-on jeep"
                width={308}
                height={308}
                loading="lazy"
              />
            </figure>
            <figure className="gf-photo gf-photo--2 img-contain">
              <img
                src="/img/bikes/img17.jpg"
                alt="Kids sports electric bike"
                width={2528}
                height={2536}
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* shop: Ludhiana storefront shutters, address & opening hours */}
      <section id="shop" data-8b-section="shop" aria-labelledby="shop-title">
        <div className="sp-grid u-wrap">
          <figure className="sp-front">
            <img
              src="/img/hero-toy.jpg"
              alt="Children playing with colourful building blocks at Jakc & Jill Toys"
              width={1240}
              height={698}
              loading="lazy"
            />
            <span className="sp-shutters" aria-hidden="true">
              <span className="sp-shutter"></span>
              <span className="sp-shutter"></span>
              <span className="sp-shutter"></span>
              <span className="sp-shutter"></span>
            </span>
          </figure>
          <div className="sp-title m-surface-2">
            <h2 id="shop-title" className="m-text-3">
              Ludhiana, Punjab 141001
            </h2>
            <p className="m-text-4">
              Serving families across Ludhiana and Punjab with electric jeeps, kids bikes, baby gear and educational
              toys.
            </p>
            <a
              className="m-btn-2"
              href="https://www.google.com/maps/search/?api=1&query=Ludhiana,+Punjab+141001,+India"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="m-btn-2__label">
                <span className="m-btn-2__text">Get directions</span>
              </span>
            </a>
          </div>
          <div className="sp-hours m-surface">
            <h3 className="m-text-7">Opening hours</h3>
            <dl className="sp-times">
              <div>
                <dt className="m-text-5">Monday to Sunday</dt>
                <dd className="m-text">9:00 AM – 9:00 PM IST</dd>
              </div>
              <div>
                <dt className="m-text-5">WhatsApp &amp; Phone</dt>
                <dd className="m-text">+91-98765-43210</dd>
              </div>
              <div>
                <dt className="m-text-5">Location</dt>
                <dd className="m-text">Ludhiana, Punjab, India</dd>
              </div>
            </dl>
          </div>
          <figure className="sp-ducks img-contain">
            <img
              src="/img/bikes/img14.jpg"
              alt="Classic kids electric scooter on display"
              width={1500}
              height={1500}
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* faq: native details elements with real store information */}
      <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
        <div className="fq-grid u-wrap">
          <div className="fq-head">
            <h2 id="faq-title" className="m-text-3" data-8b-motion="slide">
              Questions parents ask
            </h2>
            <p className="m-text-4" data-8b-motion="slide">
              Everything you need to know about visiting our Ludhiana store, payment options and checking product
              availability.
            </p>
          </div>
          <div className="fq-list" data-8b-items>
            <details>
              <summary>
                <span className="m-text-7 fq-q">Where is Jakc &amp; Jill Toys located?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                Our physical store is in Ludhiana, Punjab (141001), India. We are open Monday through Sunday from 9:00
                AM to 9:00 PM IST so you can see our collection in person.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">How do I check stock or pricing for a toy?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                Open any product page in our catalog and click &ldquo;Get Product&rdquo; to message our team on WhatsApp
                with the exact product link and photo, or call +91-98765-43210.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">What payment methods do you accept?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                We accept cash, major credit and debit cards, UPI payments (PhonePe, Google Pay, Paytm) and bank
                transfers.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">Are age recommendations listed on the toys?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                Yes. Every product in our catalog displays its recommended age range, key features and safety details.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">What types of toys and baby products do you carry?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                We carry 4×4 electric jeeps and ride-on cars, battery sports bikes and scooters, plus baby cradles,
                bassinets, strollers, highchairs, walkers and bouncers.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* contact: Ludhiana store address, phone, email, hours and inquiry form */}
      <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
        <div className="ct-card m-surface u-wrap">
          <div className="ct-info">
            <h2 id="contact-title" className="m-text-3">
              Come and play
            </h2>
            <ul className="ct-list" data-8b-items>
              <li
                className="ct-item"
                style={
                  {
                    '--contact-li-ct-item-translate-from': '70px',
                    '--contact-li-ct-item-translate-from-2': '40px',
                    '--contact-li-ct-item-rotate-from': '-9deg',
                    '--contact-li-ct-item-translate-from-m': '21px'
                  } as React.CSSProperties
                }
              >
                <span className="m-badge-3">Shop</span>
                <span className="m-text">Ludhiana, Punjab 141001, India</span>
              </li>
              <li
                className="ct-item"
                style={
                  {
                    '--contact-li-ct-item-translate-from': '-24px',
                    '--contact-li-ct-item-translate-from-2': '-10px',
                    '--contact-li-ct-item-rotate-from': '8deg',
                    '--contact-li-ct-item-translate-from-m': '-7.2px'
                  } as React.CSSProperties
                }
              >
                <span className="m-badge-2">Call</span>
                <a className="m-link" href="tel:+919876543210">
                  +91-98765-43210
                </a>
              </li>
              <li
                className="ct-item"
                style={
                  {
                    '--contact-li-ct-item-translate-from': '110px',
                    '--contact-li-ct-item-translate-from-2': '-30px',
                    '--contact-li-ct-item-rotate-from': '-13deg',
                    '--contact-li-ct-item-translate-from-m': '33px'
                  } as React.CSSProperties
                }
              >
                <span className="m-badge">Email</span>
                <a className="m-link" href="mailto:info@jakcnjill.com">
                  info@jakcnjill.com
                </a>
              </li>
              <li
                className="ct-item"
                style={
                  {
                    '--contact-li-ct-item-translate-from': '30px',
                    '--contact-li-ct-item-translate-from-2': '-70px',
                    '--contact-li-ct-item-rotate-from': '11deg',
                    '--contact-li-ct-item-translate-from-m': '9px'
                  } as React.CSSProperties
                }
              >
                <span className="m-badge-4">Open</span>
                <span className="m-text">Mon – Sun, 9:00 AM – 9:00 PM IST</span>
              </li>
            </ul>
          </div>

          <form className="ct-form" onSubmit={handleContactSubmit}>
            <p className="m-text-4 ct-form__lead">
              Looking for a specific jeep, bike, or baby item? Ask us and we&apos;ll help right away.
            </p>
            <label className="m-text-5" htmlFor="ct-name">
              Your name
            </label>
            <input
              className="m-field"
              id="ct-name"
              name="name"
              type="text"
              autoComplete="name"
              value={contactForm.name}
              onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
              required
            />
            <label className="m-text-5" htmlFor="ct-email">
              Email
            </label>
            <input
              className="m-field"
              id="ct-email"
              name="email"
              type="email"
              autoComplete="email"
              value={contactForm.email}
              onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
              required
            />
            <label className="m-text-5" htmlFor="ct-message">
              What are you looking for?
            </label>
            <textarea
              className="m-field"
              id="ct-message"
              name="message"
              rows={4}
              value={contactForm.message}
              onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
              required
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '12px' }}>
              <button className="m-btn-2" type="submit" style={{ marginTop: 0 }}>
                <span className="m-btn-2__label">
                  <span className="m-btn-2__text">Send enquiry</span>
                </span>
              </button>
              <button type="button" className="m-btn-3" onClick={openWhatsAppInquiry}>
                Send via WhatsApp
              </button>
            </div>
            {contactSent && (
              <div className="ct-feedback m-text" role="status">
                <strong>Thanks, {contactForm.name || 'friend'}!</strong> Your note is ready — for an instant reply
                from our Ludhiana store, tap &ldquo;Send via WhatsApp&rdquo; or call{' '}
                <a className="m-link" href="tel:+919876543210">
                  +91-98765-43210
                </a>
                .
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
};

export default Home;
