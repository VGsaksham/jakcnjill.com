import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { toys, categories, Toy } from '../data/toys';
import { initMotion8b } from '../lib/motion8b';

const getCatalogSample = (categoryId: string): Toy[] => {
  const pool = categoryId === 'all' ? toys : toys.filter((t) => t.category === categoryId);
  return [...pool].sort(() => 0.5 - Math.random()).slice(0, 8);
};

const SPOTLIGHT_CARDS = [
  {
    to: '/toy/2',
    age: 'Age 6+',
    name: 'KP-906 Jeep',
    img: '/img/jeep/img35.jpg',
    w: 308,
    h: 308,
    role: 'Cars & Rideables',
    quote: '“LED headlights, music system and 50m remote range.”'
  },
  {
    to: '/toy/27',
    age: 'Age 6–12',
    name: 'Sports Bike',
    img: '/img/editorial-bike.jpg',
    w: 1024,
    h: 1024,
    role: 'Bikes & Rideables',
    quote: '“Battery powered with sleek styling and training wheels.”'
  },
  {
    to: '/toy/132',
    age: '0–6 mos',
    name: 'Nursery Gear',
    img: '/img/editorial-baby.jpg',
    w: 1024,
    h: 1024,
    role: 'Baby Products',
    quote: '“Co-sleeper cradles, rockers and soft companions.”'
  },
  {
    to: '/toy/94',
    age: 'Age 1–3',
    name: '360° Walker',
    img: '/img/baby/babywalker(1).jpeg',
    w: 1600,
    h: 1600,
    role: 'Toddler Gear',
    quote: '“Adjustable seat height with safe smooth-rolling wheels.”'
  },
  {
    to: '/toys',
    age: 'All ages',
    name: 'Play Sets',
    img: 'https://images.unsplash.com/photo-1583156944293-8951639522fc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a2lkcyUyMGNyYWZ0JTIwc3VwcGxpZXN8ZW58MXwyfHx8MTc5MTQxNDQ2NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60',
    w: 3456,
    h: 3456,
    role: 'Craft & Play',
    quote: '“Bright colours and sturdy builds ready for daily play.”'
  }
];

const TILE_COORDS = [
  { c: 0, r: 0, last: false, alt: 'A bright red and black kids 4x4 electric ride-on jeep parked on a sunny patio' },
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
  const [activeCat, setActiveCat] = useState<string>('all');
  const [catalogPicks, setCatalogPicks] = useState<Toy[]>(() => getCatalogSample('all'));
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  const visibleCategories = useMemo(
    () => categories.filter((c) => toys.some((t) => t.category === c.id)),
    []
  );

  // Initialize 8B scroll-driven measurement & motion observers on Home
  useEffect(() => {
    const cleanup = initMotion8b({ enableWheel: true });
    return cleanup;
  }, []);

  // Refresh featured products every 10 minutes, matching original Home behavior
  useEffect(() => {
    const interval = setInterval(() => {
      setCatalogPicks(getCatalogSample(activeCat));
    }, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, [activeCat]);

  const handleCategoryTab = (catId: string) => {
    setActiveCat(catId);
    setCatalogPicks(getCatalogSample(catId));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
  };

  return (
    <>
      <Helmet>
        <title>Jakc &amp; Jill — a toy shop for curious kids, Ludhiana</title>
        <meta
          name="description"
          content="Jakc & Jill Toys in Ludhiana. Electric 4x4 jeeps, kids sports bikes, baby gear, cradles and playful gifts. Open daily 9AM to 9PM."
        />
        <link rel="canonical" href="https://jakcnjill.com/" />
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
                Built for big grins, built to survive real play.
              </h1>
              <p className="m-text-4 op-two__lead">
                From electric 4&times;4 jeeps and kids sports bikes to soft baby cradles — everything in our Ludhiana
                shop is picked for safe, lasting fun.
              </p>
              <div className="op-two__cta">
                <Link className="m-btn" to="/toys">
                  <span className="m-btn__label">
                    <span className="m-btn__text">Browse catalogue</span>
                  </span>
                </Link>
                <a className="m-link" href="#contact">
                  Plan a visit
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
                      src="/img/editorial-jeep.jpg"
                      alt={tile.alt}
                      width={1024}
                      height={1024}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* shelves: six shelf blocks matching template cadence with full-bleed photos */}
      <section id="shelves" data-8b-section="shelves" aria-labelledby="shelves-title">
        <div className="sh-view">
          <header className="sh-head u-wrap">
            <h2 id="shelves-title" className="m-text-3">
              Shelved by the question, not the aisle
            </h2>
            <p className="m-text-4">
              Kids don&apos;t shop by model code. They shop by what they want to drive, build or cuddle, so that&apos;s
              how our shelves work.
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
                <p className="m-text sh-ex">4&times;4 electric jeeps, remote SUVs, LED headlights.</p>
                <figure className="sh-photo">
                  <img
                    src="/img/jeep/img35.jpg"
                    alt="KP-906 kids electric 4x4 jeep with glowing headlights"
                    width={308}
                    height={308}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">Ready for two wheels?</p>
                <p className="sh-kind">
                  <Link to="/toys?category=bikes" className="m-badge-3" style={{ textDecoration: 'none' }}>
                    Bikes &amp; Scooters
                  </Link>
                </p>
                <p className="m-text sh-ex">Battery sports bikes, classic scooters, training wheels.</p>
                <figure className="sh-photo">
                  <img
                    src="/img/editorial-bike.jpg"
                    alt="Colourful kids sports ride-on motorcycle on a sunlit patio"
                    width={1024}
                    height={1024}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">Time for a nap?</p>
                <p className="sh-kind">
                  <Link to="/toys?category=baby" className="m-badge" style={{ textDecoration: 'none' }}>
                    Baby &amp; Nursery
                  </Link>
                </p>
                <p className="m-text sh-ex">Rocking cradles, travel cots, strollers and walkers.</p>
                <figure className="sh-photo">
                  <img
                    src="/img/editorial-baby.jpg"
                    alt="Sunlit nursery corner with wooden rocking cradle, plush toys and ride-on car"
                    width={1024}
                    height={1024}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">How high can it go?</p>
                <p className="sh-kind">
                  <Link to="/toys" className="m-badge-4" style={{ textDecoration: 'none' }}>
                    Building
                  </Link>
                </p>
                <p className="m-text sh-ex">Wooden blocks, stacking towers and colourful bricks.</p>
                <figure className="sh-photo">
                  <img
                    src="https://images.unsplash.com/photo-1762102369311-666bd62eb3d8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d29vZGVuJTIwYnVpbGRpbmclMjBibG9ja3N8ZW58MXwyfHx8MTc5MTQxNDQ2MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60"
                    alt="Wooden cubes, cones and balls balanced in a tall tower"
                    width={2560}
                    height={2560}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">What&apos;s this button do?</p>
                <p className="sh-kind">
                  <Link to="/toys" className="m-badge-2" style={{ textDecoration: 'none' }}>
                    Lights &amp; Sounds
                  </Link>
                </p>
                <p className="m-text sh-ex">Tin walkers, music players, anything with a switch.</p>
                <figure className="sh-photo">
                  <img
                    src="https://images.unsplash.com/photo-1680714794307-f74f962391d9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dG95JTIwcm9ib3R8ZW58MXwyfHx8MTc5MTQxNDQ2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60"
                    alt="A red tin robot toy with an antenna on its head"
                    width={3200}
                    height={3381}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">Who wants a cuddle?</p>
                <p className="sh-kind">
                  <Link to="/toys" className="m-badge-3" style={{ textDecoration: 'none' }}>
                    Soft toys
                  </Link>
                </p>
                <p className="m-text sh-ex">Octopuses, bears, bunnies and soft rattles.</p>
                <figure className="sh-photo">
                  <img
                    src="https://images.unsplash.com/photo-1671043119167-d1b8f88a88c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGx1c2glMjB0b3l8ZW58MXwyfHx8MTc5MTQxNDQ2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60"
                    alt="A smiling red plush octopus sitting on a table"
                    width={2252}
                    height={2251}
                    loading="lazy"
                  />
                </figure>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* catalogue: interactive live catalogue loaded from src/data/toys.ts */}
      <section id="catalogue" data-8b-section="catalogue" aria-labelledby="catalogue-title">
        <div className="u-wrap">
          <header className="ct-head">
            <h2 id="catalogue-title" className="m-text-3">
              The toy catalogue
            </h2>
            <p className="m-text-4">
              Live from our shelves — filter by category or open the full {toys.length}-item catalogue for search and
              photos.
            </p>
          </header>

          <div className="cat-bar">
            <div className="cat-pills" role="tablist" aria-label="Filter catalogue by category">
              <button
                type="button"
                className={`cat-pill${activeCat === 'all' ? ' is-active' : ''}`}
                onClick={() => handleCategoryTab('all')}
              >
                All ({toys.length})
              </button>
              {visibleCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`cat-pill${activeCat === cat.id ? ' is-active' : ''}`}
                  onClick={() => handleCategoryTab(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <div className="cat-actions">
              <button
                type="button"
                className="m-link"
                style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0 }}
                onClick={() => setCatalogPicks(getCatalogSample(activeCat))}
              >
                Shuffle picks
              </button>
              <Link className="m-btn-2" to="/toys">
                <span className="m-btn-2__label">
                  <span className="m-btn-2__text">Open full catalogue</span>
                </span>
              </Link>
            </div>
          </div>

          <div className="cat-grid">
            {catalogPicks.map((product) => {
              const cat = categories.find((c) => c.id === product.category);
              return (
                <article key={product.id} className="cat-card">
                  <div className="cat-card__photo">
                    <img src={encodeURI(product.image)} alt={product.name} loading="lazy" />
                  </div>
                  <div className="cat-card__meta">
                    <span className="m-badge-3">{cat?.name || product.category}</span>
                    <span className="m-text-5">{product.age}</span>
                  </div>
                  <h3 className="m-text-7 cat-card__title">{product.name}</h3>
                  {product.showPrice && (
                    <p className="m-text cat-card__price">Rs. {product.price.toLocaleString()}</p>
                  )}
                  <Link to={`/toy/${product.id}`} className="m-btn-2 cat-card__cta">
                    <span className="m-btn-2__label">
                      <span className="m-btn-2__text">View toy</span>
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* squad: five trading cards fanned out on scroll */}
      <section id="squad" data-8b-section="squad" aria-labelledby="squad-title">
        <header className="sq-head u-wrap">
          <h2 id="squad-title" className="m-text-3">
            Shelf favourites
          </h2>
          <p className="m-text-4">
            Five picks across every age group, from newborn cradles to 4&times;4 electric jeeps and sports bikes.
          </p>
        </header>
        <ul className="sq-deck u-wrap" data-8b-items data-8b-fixed="5" data-8b-box="squad-deck">
          {SPOTLIGHT_CARDS.map((card) => (
            <li key={card.name} className="sq-card" data-8b-box="squad-card">
              <article className="sq-card__in u-notch">
                <p className="u-notch__tab sq-age m-text-5">{card.age}</p>
                <h3 className="m-text-7 sq-name">
                  <Link to={card.to} style={{ textDecoration: 'none' }}>
                    {card.name}
                  </Link>
                </h3>
                <figure className="sq-photo">
                  <img src={encodeURI(card.img)} alt={card.name} width={card.w} height={card.h} loading="lazy" />
                </figure>
                <p className="m-text-5 sq-role">{card.role}</p>
                <p className="m-text-6 sq-verdict">{card.quote}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* hospital: the care & setup counter */}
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
              The toy care counter
            </h2>
            <p className="m-text-4 ho-lead">
              Bring us the ride-on with a tired battery, the remote that needs pairing, or the bear with a loose seam.
              Daily help at our store counter.
            </p>
            <ul className="ho-tags" aria-label="Care counter services" data-8b-items>
              <li
                data-8b-motion="tumble"
                style={{ '--r': '-5deg', '--tumble-rotate-from': '-5deg' } as React.CSSProperties}
                data-8b-enter="90%"
              >
                <span className="m-badge-3">Battery check</span>
              </li>
              <li
                data-8b-motion="tumble"
                style={{ '--r': '4deg', '--tumble-rotate-from': '11deg' } as React.CSSProperties}
                data-8b-enter="90%"
              >
                <span className="m-badge">Remote pairing</span>
              </li>
              <li
                data-8b-motion="tumble"
                style={{ '--r': '-3deg', '--tumble-rotate-from': '-11deg' } as React.CSSProperties}
                data-8b-enter="90%"
              >
                <span className="m-badge-2">Wheels &amp; axles</span>
              </li>
              <li
                data-8b-motion="tumble"
                style={{ '--r': '6deg', '--tumble-rotate-from': '17deg' } as React.CSSProperties}
                data-8b-enter="90%"
              >
                <span className="m-badge-4">Age fitting</span>
              </li>
              <li
                data-8b-motion="tumble"
                style={{ '--r': '-6deg', '--tumble-rotate-from': '-6deg' } as React.CSSProperties}
                data-8b-enter="90%"
              >
                <span className="m-badge">In-store demo</span>
              </li>
            </ul>
            <p className="m-text-6 ho-note">Ask at the counter or call ahead for parts and sizing help.</p>
          </div>
          <figure className="ho-photo">
            <img
              src="https://images.unsplash.com/photo-1769107294962-df3b0af7e782?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dGVkZHklMjBiZWFyJTIwcmVwYWlyJTIwc2V3aW5nfGVufDF8MHx8fDE3OTE0MTQ1MDF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=420&q=60"
              alt="Hands repairing a red teddy bear with fresh cotton"
              width={4608}
              height={3072}
              loading="lazy"
            />
          </figure>
          <figure className="ho-photo">
            <img
              src="https://images.unsplash.com/photo-1767777230445-3ba39170835c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dGVkZHklMjBiZWFyJTIwcmVwYWlyJTIwc2V3aW5nfGVufDF8MHx8fDE3OTE0MTQ1MDF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=420&q=60"
              alt="A worn corduroy teddy bear resting on a table"
              width={3984}
              height={2656}
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* tinker: four store corners strung on the blue ribbon */}
      <section id="tinker" data-8b-section="tinker" aria-labelledby="tinker-title">
        <header className="tk-head u-wrap">
          <h2 id="tinker-title" className="m-text-3">
            Four corners of the shop
          </h2>
          <p className="m-text-4">
            Open every day from nine to nine. Come try the big wheelers, check the baby gear, or build something small.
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
                    src="/img/editorial-jeep.jpg"
                    alt="Red 4x4 electric ride-on jeep"
                    width={1024}
                    height={1024}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Test-drive a 4&times;4</h3>
                <p className="m-text tk-line">Remote control, music system and soft-start pedals.</p>
              </article>
            </li>
            <li className="tk-session">
              <article className="tk-card u-notch">
                <p className="u-notch__tab tk-date m-text-5">Ages 6–12</p>
                <figure className="tk-photo">
                  <img
                    src="/img/editorial-bike.jpg"
                    alt="Kids sports ride-on bike"
                    width={1024}
                    height={1024}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Pick your ride</h3>
                <p className="m-text tk-line">Sports bikes and scooters sized for growing riders.</p>
              </article>
            </li>
            <li className="tk-session">
              <article className="tk-card u-notch">
                <p className="u-notch__tab tk-date m-text-5">All ages</p>
                <figure className="tk-photo">
                  <img
                    src="https://images.unsplash.com/photo-1590333626353-98887fe31d2c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWFyYmxlJTIwcnVuJTIwdG95fGVufDF8MHx8fDE3OTE0MTQ1MDN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=480&q=60"
                    alt="A green and red marble run with looping tracks"
                    width={6000}
                    height={4000}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Build &amp; tinker</h3>
                <p className="m-text tk-line">Blocks, tracks and wooden kits made for busy hands.</p>
              </article>
            </li>
            <li className="tk-session">
              <article className="tk-card u-notch">
                <p className="u-notch__tab tk-date m-text-5">0–3 yrs</p>
                <figure className="tk-photo">
                  <img
                    src="/img/hero-toy.jpg"
                    alt="Boy and girl building tall colourful toy towers"
                    width={1240}
                    height={698}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Play table corner</h3>
                <p className="m-text tk-line">Try walkers, early-years toys and bright building blocks.</p>
              </article>
            </li>
          </ol>
          <span className="tk-ball" aria-hidden="true"></span>
        </div>
      </section>

      {/* swap: magnifying lens section with 3 notes */}
      <section id="swap" data-8b-section="swap" aria-labelledby="swap-title">
        <div className="sw-grid u-wrap">
          <div className="sw-text">
            <h2 id="swap-title" className="m-text-3">
              Look close before you choose
            </h2>
            <p className="m-text-4">
              Every listing carries clear age guidance, safety features and real photos so nothing surprises you at the
              door.
            </p>
            <ul className="sw-rules" aria-label="Toy standards" data-8b-items>
              <li>
                <span className="m-badge-2">Safety checked</span>
              </li>
              <li>
                <span className="m-badge-3">Real photos</span>
              </li>
              <li>
                <span className="m-badge">Age tagged</span>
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
                src="https://images.unsplash.com/photo-1561584297-91718347e42d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Ym94JTIwb2YlMjBvbGQlMjB0b3lzfGVufDF8MHx8fDE3OTE0MTQ1MDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1390&q=60"
                alt="A table crowded with toy cars, a pink coach, a tin airliner and small figures"
                width={5328}
                height={4000}
                loading="lazy"
              />
              <div className="sw-lens" aria-hidden="true">
                <img
                  src="https://images.unsplash.com/photo-1561584297-91718347e42d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Ym94JTIwb2YlMjBvbGQlMjB0b3lzfGVufDF8MHx8fDE3OTE0MTQ1MDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1390&q=60"
                  alt=""
                  width={5328}
                  height={4000}
                  loading="lazy"
                />
              </div>
            </div>
            <figcaption>
              <ol className="sw-notes" data-8b-items data-8b-fixed="3">
                <li className="m-text" data-x="31" data-y="40">
                  Classic ride-ons and push cars built for steady indoor floors and gardens.
                </li>
                <li className="m-text" data-x="83" data-y="69">
                  Small figures, walkers and nursery staples checked for smooth edges.
                </li>
                <li className="m-text" data-x="46" data-y="58">
                  Zoom any toy photo in our catalogue or ask us for a closer snap on WhatsApp.
                </li>
              </ol>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* gifts: 3-step guide on candy pink card */}
      <section id="gifts" data-8b-section="gifts" aria-labelledby="gifts-title">
        <div className="gf-card m-surface-2 u-wrap" data-8b-box="gifts-card">
          <svg className="gf-burst" data-8b-box="gifts-burst" viewBox="0 0 200 200" aria-hidden="true">
            <polygon
              fill="currentColor"
              points="100.0,0.0 114.7,35.7 143.4,9.9 141.2,48.4 178.2,37.7 159.5,71.4 197.5,77.7 166.0,100.0 197.5,122.3 159.5,128.6 178.2,162.3 141.2,151.6 143.4,190.1 114.7,164.3 100.0,200.0 85.3,164.3 56.6,190.1 58.8,151.6 21.8,162.3 40.5,128.6 2.5,122.3 34.0,100.0 2.5,77.7 40.5,71.4 21.8,37.7 58.8,48.4 56.6,9.9 85.3,35.7"
            />
          </svg>
          <p className="gf-sticker m-text-5">Open daily 9 AM – 9 PM</p>
          <div className="gf-text">
            <h2 id="gifts-title" className="m-text-3">
              Birthday gifts that actually fit
            </h2>
            <p className="m-text-4">
              Pick from our online catalogue, ask us by phone or WhatsApp, and see the toy in store before the party.
            </p>
            <ol className="gf-steps" data-8b-items>
              <li>
                <span className="gf-num m-text-7">1</span>
                <p className="m-text">
                  <strong>Pick.</strong> Wander the shelves or filter our catalogue by age and category.
                </p>
              </li>
              <li>
                <span className="gf-num m-text-7">2</span>
                <p className="m-text">
                  <strong>Check.</strong> Tap &ldquo;Get Product&rdquo; on any toy to confirm stock and pricing.
                </p>
              </li>
              <li>
                <span className="gf-num m-text-7">3</span>
                <p className="m-text">
                  <strong>Collect.</strong> Drop by Ludhiana any day of the week to pick it up.
                </p>
              </li>
            </ol>
            <Link className="m-btn-2" to="/toys">
              <span className="m-btn-2__label">
                <span className="m-btn-2__text">Open catalogue</span>
              </span>
            </Link>
          </div>
          <div className="gf-photos">
            <figure className="gf-photo gf-photo--1">
              <img
                src="https://images.unsplash.com/photo-1595481197464-eddddfe2624c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d3JhcHBlZCUyMGdpZnRzJTIwY29sb3JmdWwlMjBwYXBlcnxlbnwxfDB8fHwxNzkxNDE0NTA1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60"
                alt="Rolls of brightly patterned wrapping paper standing side by side"
                width={4240}
                height={2384}
                loading="lazy"
              />
            </figure>
            <figure className="gf-photo gf-photo--2">
              <img
                src="https://images.unsplash.com/photo-1667864811044-b0bcd9ed4a46?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d3JhcHBlZCUyMGdpZnRzJTIwY29sb3JmdWwlMjBwYXBlcnxlbnwxfDB8fHwxNzkxNDE0NTA1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60"
                alt="A pink gift bag stuffed with tissue paper next to a starry box"
                width={4649}
                height={3486}
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* shop: shopfront behind 4 shutters, address & hours */}
      <section id="shop" data-8b-section="shop" aria-labelledby="shop-title">
        <div className="sp-grid u-wrap">
          <figure className="sp-front">
            <img
              src="https://images.unsplash.com/photo-1761396742176-b6a5f17f9620?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG95JTIwc3RvcmUlMjB3aW5kb3d8ZW58MXwwfHx8MTc5MTQxNDUwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=900&q=60"
              alt="A bright toy shop window display"
              width={4288}
              height={2848}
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
              Electric jeeps, kids bikes and baby gear under one roof — serving families across Punjab.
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
                <dt className="m-text-5">Monday to Friday</dt>
                <dd className="m-text">9:00 AM – 9:00 PM</dd>
              </div>
              <div>
                <dt className="m-text-5">Saturday</dt>
                <dd className="m-text">9:00 AM – 9:00 PM</dd>
              </div>
              <div>
                <dt className="m-text-5">Sunday</dt>
                <dd className="m-text">9:00 AM – 9:00 PM</dd>
              </div>
            </dl>
          </div>
          <figure className="sp-ducks">
            <img
              src="https://images.unsplash.com/photo-1760888330937-d24ee083878c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dG95JTIwc3RvcmUlMjB3aW5kb3d8ZW58MXwwfHx8MTc5MTQxNDUwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=740&q=60"
              alt="Rows of yellow rubber ducks lined up on shelves"
              width={4032}
              height={2268}
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* faq: five crisp Q&As */}
      <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
        <div className="fq-grid u-wrap">
          <div className="fq-head">
            <h2 id="faq-title" className="m-text-3" data-8b-motion="slide">
              Questions grown-ups ask
            </h2>
            <p className="m-text-4" data-8b-motion="slide">
              Kids mostly ask which jeep goes fastest. Come in and test the horn.
            </p>
          </div>
          <div className="fq-list" data-8b-items>
            <details>
              <summary>
                <span className="m-text-7 fq-q">Can we see the toys in person?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                Yes. Visit our store in Ludhiana, Punjab any day of the week between 9:00 AM and 9:00 PM IST.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">How do I check stock or pricing?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                Open any item in the catalogue and tap &ldquo;Get Product&rdquo; to message us on WhatsApp, or call
                +91-98765-43210.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">What payment methods do you accept?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                We accept cash, credit and debit cards, UPI (PhonePe, Google Pay, Paytm) and bank transfers.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">Do listings include age ranges?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                Every toy in the catalogue lists its recommended age band, weight capacity where applicable and key
                safety details.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">Do you carry baby gear as well as toys?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                Yes — co-sleeper bassinets, travel cots, strollers, highchairs, rockers and walkers alongside jeeps and
                bikes.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* contact: shop details beside enquiry form */}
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
                <span className="m-text">Every day, 9:00 AM – 9:00 PM</span>
              </li>
            </ul>
          </div>

          <form className="ct-form" onSubmit={handleContactSubmit}>
            <p className="m-text-4 ct-form__lead">
              Looking for something? Ask us and we&apos;ll check the shelf for you.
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
            <button className="m-btn-2" type="submit">
              <span className="m-btn-2__label">
                <span className="m-btn-2__text">Send it</span>
              </span>
            </button>
            {contactSent && (
              <div className="ct-feedback m-text" role="status">
                <strong>Note saved for {contactForm.name || 'you'}!</strong> For a quick answer, reach us on{' '}
                <a className="m-link" href="tel:+919876543210">
                  +91-98765-43210
                </a>{' '}
                or{' '}
                <a
                  className="m-link"
                  href={`https://wa.me/919876543210?text=${encodeURIComponent(
                    `Hi Jakc & Jill! Name: ${contactForm.name} (${contactForm.email}). ${contactForm.message}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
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
