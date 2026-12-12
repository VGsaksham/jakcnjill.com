import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { initMotion8b } from '../lib/motion8b';

const OPENING_PHOTO =
  'https://images.unsplash.com/photo-1690145150475-3ce6bc09e4bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60';

const SWAP_PHOTO =
  'https://images.unsplash.com/photo-1561584297-91718347e42d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Ym94JTIwb2YlMjBvbGQlMjB0b3lzfGVufDF8MHx8fDE3OTE0MTQ1MDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1390&q=60';

const TILE_COORDS = [
  { c: 0, r: 0, last: false, alt: 'A girl laughing as she climbs over a railing, her hand reaching out' },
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
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    const cleanup = initMotion8b({ enableWheel: true });
    return cleanup;
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
  };

  return (
    <>
      <Helmet>
        <title>Jakc &amp; Jill — a toy shop for nosy kids, Ludhiana</title>
        <meta
          name="description"
          content="Jakc & Jill is an independent toy shop in Ludhiana. Every toy on our shelves has been play-tested by local kids first. Toy hospital, swap box, birthday lists and a free Saturday tinker table."
        />
        <link rel="canonical" href="https://jakcnjill.com/" />
      </Helmet>

      {/* opening: one held screen: the shop's promise, a lead and two links beside a 3 by 3 photo puzzle that solves itself as you scroll */}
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
                No toy gets a shelf until a kid has tried to break it.
              </h1>
              <p className="m-text-4 op-two__lead">
                Every month a squad of kids from the streets around the shop takes new toys home. If a toy bores them,
                snaps, or vanishes under the sofa within a week, it never reaches our shelves.
              </p>
              <div className="op-two__cta">
                <Link className="m-btn" to="/toys">
                  <span className="m-btn__label">
                    <span className="m-btn__text">Browse catalogue</span>
                  </span>
                </Link>
                <a className="m-link" href="#squad">
                  Meet the Test Squad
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
                      src={OPENING_PHOTO}
                      alt={tile.alt}
                      width={4160}
                      height={6240}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* shelves: six shelf blocks, each a question kids ask, with a category pill, a line of examples and a square toy photo */}
      <section id="shelves" data-8b-section="shelves" aria-labelledby="shelves-title">
        <div className="sh-view">
          <header className="sh-head u-wrap">
            <h2 id="shelves-title" className="m-text-3">
              Shelved by the question, not the age
            </h2>
            <p className="m-text-4">
              Kids don&apos;t shop by age band. They shop by what they&apos;re itching to find out, so that&apos;s how
              the whole shop is sorted.{' '}
              <Link className="m-link" to="/toys">
                Open full catalogue
              </Link>
            </p>
          </header>
          <div className="sh-track" data-8b-box="shelves-track@section">
            <ul className="sh-list" data-8b-items data-8b-box="shelves-list@section">
              <li className="sh-item">
                <p className="m-text-7 sh-q">How does it work?</p>
                <p className="sh-kind">
                  <span className="m-badge-2">Science kits</span>
                </p>
                <p className="m-text sh-ex">Microscopes, crystal gardens, circuits that buzz.</p>
                <figure className="sh-photo">
                  <img
                    src="https://images.unsplash.com/photo-1782320400061-fbbf7a6098f4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a2lkcyUyMHNjaWVuY2UlMjBraXR8ZW58MXwyfHx8MTc5MTQxNDQ2Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60"
                    alt="Five test tubes of coloured water in a wooden rack"
                    width={2688}
                    height={2688}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">How high can it go?</p>
                <p className="sh-kind">
                  <span className="m-badge-3">Building</span>
                </p>
                <p className="m-text sh-ex">Wooden blocks, magnetic tiles, balancing towers.</p>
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
                <p className="m-text-7 sh-q">Can I make my own?</p>
                <p className="sh-kind">
                  <span className="m-badge">Craft boxes</span>
                </p>
                <p className="m-text sh-ex">Paints, clay, looms and far too much glitter.</p>
                <figure className="sh-photo">
                  <img
                    src="https://images.unsplash.com/photo-1583156944293-8951639522fc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a2lkcyUyMGNyYWZ0JTIwc3VwcGxpZXN8ZW58MXwyfHx8MTc5MTQxNDQ2NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60"
                    alt="Paints, brushes and coloured pencils laid out on a green table"
                    width={3456}
                    height={3456}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">Where does this bit go?</p>
                <p className="sh-kind">
                  <span className="m-badge-4">Puzzles</span>
                </p>
                <p className="m-text sh-ex">Jigsaws from 12 to 1,000 pieces, tangrams, 3D puzzles.</p>
                <figure className="sh-photo">
                  <img
                    src="https://images.unsplash.com/photo-1684773585761-fde68b4ece42?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8amlnc2F3JTIwcHV6emxlJTIwcGllY2VzfGVufDF8Mnx8fDE3OTE0MTQ0NjF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60"
                    alt="Hundreds of jigsaw pieces spread over a wooden table"
                    width={3456}
                    height={3456}
                    loading="lazy"
                  />
                </figure>
              </li>
              <li className="sh-item">
                <p className="m-text-7 sh-q">What does this button do?</p>
                <p className="sh-kind">
                  <span className="m-badge-2">Wind-ups and robots</span>
                </p>
                <p className="m-text sh-ex">Tin walkers, coding bots, anything with a key.</p>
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
                  <span className="m-badge-3">Soft toys</span>
                </p>
                <p className="m-text sh-ex">Octopuses, bears, sloths and one very large hare.</p>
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

      {/* squad: five trading cards of child testers, each with an age tab, photo, role and a handwritten verdict */}
      <section id="squad" data-8b-section="squad" aria-labelledby="squad-title">
        <header className="sq-head u-wrap">
          <h2 id="squad-title" className="m-text-3">
            Meet the Test Squad
          </h2>
          <p className="m-text-4">
            Kids from the streets around the shop. They get new toys a month before anyone else, and their verdicts go on
            our shelf tags word for word.
          </p>
        </header>
        <ul className="sq-deck u-wrap" data-8b-items data-8b-fixed="5" data-8b-box="squad-deck">
          <li className="sq-card" data-8b-box="squad-card">
            <article className="sq-card__in u-notch">
              <p className="u-notch__tab sq-age m-text-5">Age 6</p>
              <h3 className="m-text-7 sq-name">Rosa</h3>
              <figure className="sq-photo">
                <img
                  src="https://images.unsplash.com/photo-1624641328326-ecb54b7cff1f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2lybCUyMHBsYXlpbmclMjB3aXRoJTIwYmxvY2tzfGVufDF8MXx8fDE3OTE0MTQ0NzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60"
                  alt="A girl concentrating on a colourful wooden puzzle"
                  width={1856}
                  height={2784}
                  loading="lazy"
                />
              </figure>
              <p className="m-text-5 sq-role">Puzzle inspector</p>
              <p className="m-text-6 sq-verdict">“The farm one has a pig missing. I checked twice.”</p>
            </article>
          </li>
          <li className="sq-card" data-8b-box="squad-card">
            <article className="sq-card__in u-notch">
              <p className="u-notch__tab sq-age m-text-5">Age 3</p>
              <h3 className="m-text-7 sq-name">Theo</h3>
              <figure className="sq-photo">
                <img
                  src="https://images.unsplash.com/photo-1723625757222-01262d333d89?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60"
                  alt="A curly-haired toddler laughing with his hands together"
                  width={4480}
                  height={6720}
                  loading="lazy"
                />
              </figure>
              <p className="m-text-5 sq-role">Drop tester</p>
              <p className="m-text-6 sq-verdict">“I threw it down the stairs. It&apos;s fine.”</p>
            </article>
          </li>
          <li className="sq-card" data-8b-box="squad-card">
            <article className="sq-card__in u-notch">
              <p className="u-notch__tab sq-age m-text-5">Age 9</p>
              <h3 className="m-text-7 sq-name">Amara</h3>
              <figure className="sq-photo">
                <img
                  src="https://images.unsplash.com/photo-1648515471792-c13c754aa6e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGtpZCUyMGxhdWdoaW5nJTIwcGxheWluZ3xlbnwxfDF8fHwxNzkxNDE0NDczfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60"
                  alt="A girl with pigtails grinning over the edge of a table"
                  width={4329}
                  height={6494}
                  loading="lazy"
                />
              </figure>
              <p className="m-text-5 sq-role">Chief button-presser</p>
              <p className="m-text-6 sq-verdict">“If it doesn&apos;t beep, I&apos;m not interested.”</p>
            </article>
          </li>
          <li className="sq-card" data-8b-box="squad-card">
            <article className="sq-card__in u-notch">
              <p className="u-notch__tab sq-age m-text-5">Age 5</p>
              <h3 className="m-text-7 sq-name">Lily</h3>
              <figure className="sq-photo">
                <img
                  src="https://images.unsplash.com/photo-1606080255438-f908756a0169?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60"
                  alt="A small girl laughing as she peeks round a wooden fence"
                  width={2118}
                  height={3672}
                  loading="lazy"
                />
              </figure>
              <p className="m-text-5 sq-role">Hide-and-seek adviser</p>
              <p className="m-text-6 sq-verdict">“The box was better than the toy. Keep both.”</p>
            </article>
          </li>
          <li className="sq-card" data-8b-box="squad-card">
            <article className="sq-card__in u-notch">
              <p className="u-notch__tab sq-age m-text-5">Age 10</p>
              <h3 className="m-text-7 sq-name">Jonah</h3>
              <figure className="sq-photo">
                <img
                  src="https://images.unsplash.com/photo-1571593992702-27f222d4059a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60"
                  alt="A boy laughing with his friends outdoors"
                  width={2932}
                  height={4398}
                  loading="lazy"
                />
              </figure>
              <p className="m-text-5 sq-role">Board game referee</p>
              <p className="m-text-6 sq-verdict">“Nobody cried. That means it&apos;s a good game.”</p>
            </article>
          </li>
        </ul>
      </section>

      {/* hospital: the toy repair counter: a coloured card with five tilted price tags beside two photos */}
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
              The toy hospital
            </h2>
            <p className="m-text-4 ho-lead">
              Bring us the bear with the loose eye, the train that stopped, the doll who lost her stuffing. Saturday
              mornings at the counter by the window.
            </p>
            <ul className="ho-tags" aria-label="Treatments and prices" data-8b-items>
              <li
                data-8b-motion="tumble"
                style={{ '--r': '-5deg', '--tumble-rotate-from': '-5deg' } as React.CSSProperties}
                data-8b-enter="90%"
              >
                <span className="m-badge-3">Re-stuffing &middot; ₹400</span>
              </li>
              <li
                data-8b-motion="tumble"
                style={{ '--r': '4deg', '--tumble-rotate-from': '11deg' } as React.CSSProperties}
                data-8b-enter="90%"
              >
                <span className="m-badge">New eyes or buttons &middot; ₹250</span>
              </li>
              <li
                data-8b-motion="tumble"
                style={{ '--r': '-3deg', '--tumble-rotate-from': '-11deg' } as React.CSSProperties}
                data-8b-enter="90%"
              >
                <span className="m-badge-2">Torn seams &middot; from ₹300</span>
              </li>
              <li
                data-8b-motion="tumble"
                style={{ '--r': '6deg', '--tumble-rotate-from': '17deg' } as React.CSSProperties}
                data-8b-enter="90%"
              >
                <span className="m-badge-4">Wind-up repairs &middot; from ₹500</span>
              </li>
              <li
                data-8b-motion="tumble"
                style={{ '--r': '-6deg', '--tumble-rotate-from': '-6deg' } as React.CSSProperties}
                data-8b-enter="90%"
              >
                <span className="m-badge">Wheels and axles &middot; ₹300</span>
              </li>
            </ul>
            <p className="m-text-6 ho-note">
              Most patients go home within a week, with a discharge note for their owner.
            </p>
          </div>
          <figure className="ho-photo">
            <img
              src="https://images.unsplash.com/photo-1769107294962-df3b0af7e782?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dGVkZHklMjBiZWFyJTIwcmVwYWlyJTIwc2V3aW5nfGVufDF8MHx8fDE3OTE0MTQ1MDF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=420&q=60"
              alt="Hands re-stuffing a red teddy bear with fresh cotton"
              width={4608}
              height={3072}
              loading="lazy"
            />
          </figure>
          <figure className="ho-photo">
            <img
              src="https://images.unsplash.com/photo-1767777230445-3ba39170835c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dGVkZHklMjBiZWFyJTIwcmVwYWlyJTIwc2V3aW5nfGVufDF8MHx8fDE3OTE0MTQ1MDF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=420&q=60"
              alt="A worn corduroy teddy bear lying on a table, waiting for repair"
              width={3984}
              height={2656}
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* tinker: four free Saturday workshops strung on a blue ribbon, with a ball that rolls down it */}
      <section id="tinker" data-8b-section="tinker" aria-labelledby="tinker-title">
        <header className="tk-head u-wrap">
          <h2 id="tinker-title" className="m-text-3">
            The Saturday tinker table
          </h2>
          <p className="m-text-4">
            Every Saturday at ten the big table at the back is cleared for one project. Free, no booking, ages five and
            up. Grown-ups welcome to hold things.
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
                <p className="u-notch__tab tk-date m-text-5">12 Dec 2026</p>
                <figure className="tk-photo">
                  <img
                    src="https://images.unsplash.com/photo-1590333626353-98887fe31d2c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWFyYmxlJTIwcnVuJTIwdG95fGVufDF8MHx8fDE3OTE0MTQ1MDN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=480&q=60"
                    alt="A green and red plastic marble run with tracks looping down"
                    width={6000}
                    height={4000}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Build a marble run</h3>
                <p className="m-text tk-line">Cardboard tubes, tape and one very determined marble.</p>
              </article>
            </li>
            <li className="tk-session">
              <article className="tk-card u-notch">
                <p className="u-notch__tab tk-date m-text-5">19 Dec 2026</p>
                <figure className="tk-photo">
                  <img
                    src="https://images.unsplash.com/photo-1735665096798-0249c9c0f194?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFyYmxlJTIwcnVuJTIwdG95fGVufDF8MHx8fDE3OTE0MTQ1MDN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60"
                    alt="A wooden mechanical model kit assembled on a table"
                    width={4032}
                    height={3024}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Make a wooden walker</h3>
                <p className="m-text tk-line">Pop out the pieces, add a rubber band, watch it walk.</p>
              </article>
            </li>
            <li className="tk-session">
              <article className="tk-card u-notch">
                <p className="u-notch__tab tk-date m-text-5">26 Dec 2026</p>
                <figure className="tk-photo">
                  <img
                    src="https://images.unsplash.com/photo-1747720627145-e27ce8f364d2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a2lkcyUyMGJ1aWxkaW5nJTIwd29ya3Nob3AlMjB0YWJsZXxlbnwxfDB8fHwxNzkxNDE0NTAyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=480&q=60"
                    alt="A girl stacking big wooden blocks into a tower"
                    width={6192}
                    height={4128}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Tallest tower wins</h3>
                <p className="m-text tk-line">Twenty minutes, a crate of blocks, no glue allowed.</p>
              </article>
            </li>
            <li className="tk-session">
              <article className="tk-card u-notch">
                <p className="u-notch__tab tk-date m-text-5">2 Jan 2027</p>
                <figure className="tk-photo">
                  <img
                    src="https://images.unsplash.com/photo-1619287186989-3dceb7d9571f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGtpZCUyMGJ1aWxkaW5nJTIwbGVnb3xlbnwxfDF8fHwxNzkxNDE0NTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60"
                    alt="A boy building with a heap of colourful plastic bricks"
                    width={4981}
                    height={6974}
                    loading="lazy"
                  />
                </figure>
                <h3 className="m-text-7 tk-title">Brick city</h3>
                <p className="m-text tk-line">Everyone builds one street. Together it&apos;s a town.</p>
              </article>
            </li>
          </ol>
          <span className="tk-ball" aria-hidden="true"></span>
        </div>
      </section>

      {/* swap: trade-in credit: heading, three rule pills and a ribbon beside a photo of old toys with a magnifying lens */}
      <section id="swap" data-8b-section="swap" aria-labelledby="swap-title">
        <div className="sw-grid u-wrap">
          <div className="sw-text">
            <h2 id="swap-title" className="m-text-3">
              The swap box
            </h2>
            <p className="m-text-4">
              Outgrown it? Bring it in clean and working and we&apos;ll give you credit to spend in the shop. Every toy
              in the swap box has had a life before.
            </p>
            <ul className="sw-rules" aria-label="Swap rules" data-8b-items>
              <li>
                <span className="m-badge-2">Clean and working</span>
              </li>
              <li>
                <span className="m-badge-3">All the pieces, or most</span>
              </li>
              <li>
                <span className="m-badge">Credit never expires</span>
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
                src={SWAP_PHOTO}
                alt="A table crowded with old toy cars, a pink coach, a tin airliner and small figures"
                width={5328}
                height={4000}
                loading="lazy"
              />
              <div className="sw-lens" aria-hidden="true">
                <img src={SWAP_PHOTO} alt="" width={5328} height={4000} loading="lazy" />
              </div>
            </div>
            <figcaption>
              <ol className="sw-notes" data-8b-items data-8b-fixed="3">
                <li className="m-text" data-x="31" data-y="40">
                  A pink coach, traded in by twins who now ride a real one to school.
                </li>
                <li className="m-text" data-x="83" data-y="69">
                  A rubber-headed boy and a green alien. They came in together and leave together.
                </li>
                <li className="m-text" data-x="46" data-y="58">
                  A tin airliner that flew laps of a living room in Ludhiana for years.
                </li>
              </ol>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* gifts: birthday lists in three steps on a candy card with two photos and a burst sticker */}
      <section id="gifts" data-8b-section="gifts" aria-labelledby="gifts-title">
        <div className="gf-card m-surface-2 u-wrap" data-8b-box="gifts-card">
          <svg className="gf-burst" data-8b-box="gifts-burst" viewBox="0 0 200 200" aria-hidden="true">
            <polygon
              fill="currentColor"
              points="100.0,0.0 114.7,35.7 143.4,9.9 141.2,48.4 178.2,37.7 159.5,71.4 197.5,77.7 166.0,100.0 197.5,122.3 159.5,128.6 178.2,162.3 141.2,151.6 143.4,190.1 114.7,164.3 100.0,200.0 85.3,164.3 56.6,190.1 58.8,151.6 21.8,162.3 40.5,128.6 2.5,122.3 34.0,100.0 2.5,77.7 40.5,71.4 21.8,37.7 58.8,48.4 56.6,9.9 85.3,35.7"
            />
          </svg>
          <p className="gf-sticker m-text-5">Wrapped free in our own paper</p>
          <div className="gf-text">
            <h2 id="gifts-title" className="m-text-3">
              Birthday lists that actually work
            </h2>
            <p className="m-text-4">
              Your child picks from our shelves, we keep the list, and friends buy from it in the shop or by phone. No
              duplicates, no guessing.
            </p>
            <ol className="gf-steps" data-8b-items>
              <li>
                <span className="gf-num m-text-7">1</span>
                <p className="m-text">
                  <strong>Pick.</strong> Come in, wander the shelves and point. We write it all down.
                </p>
              </li>
              <li>
                <span className="gf-num m-text-7">2</span>
                <p className="m-text">
                  <strong>Share.</strong> Send friends the list&apos;s name. They buy in the shop or call us.
                </p>
              </li>
              <li>
                <span className="gf-num m-text-7">3</span>
                <p className="m-text">
                  <strong>Wrapped.</strong> Every present is wrapped and tagged, ready for the party.
                </p>
              </li>
            </ol>
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">
                <span className="m-btn-2__text">Start a list</span>
              </span>
            </a>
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

      {/* shop: shopfront photo behind four colour shutters, address, directions button and opening hours */}
      <section id="shop" data-8b-section="shop" aria-labelledby="shop-title">
        <div className="sp-grid u-wrap">
          <figure className="sp-front">
            <img
              src="https://images.unsplash.com/photo-1761396742176-b6a5f17f9620?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG95JTIwc3RvcmUlMjB3aW5kb3d8ZW58MXwwfHx8MTc5MTQxNDUwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=900&q=60"
              alt="A toy shop window with a red and yellow frame and pink flowers in front"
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
              Two floors of toys in Ludhiana, one play table, and not a single &ldquo;do not touch&rdquo; sign.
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

      {/* faq: five questions and answers in native details elements */}
      <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
        <div className="fq-grid u-wrap">
          <div className="fq-head">
            <h2 id="faq-title" className="m-text-3" data-8b-motion="slide">
              Questions grown-ups ask
            </h2>
            <p className="m-text-4" data-8b-motion="slide">
              Kids mostly ask where the toilet is. It&apos;s upstairs, past the puzzles.
            </p>
          </div>
          <div className="fq-list" data-8b-items>
            <details>
              <summary>
                <span className="m-text-7 fq-q">Can kids play with the toys in the shop?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                Yes. Everything with a &ldquo;try me&rdquo; tag is open, and the play table upstairs always has
                something set up.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">Do you post orders?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                We post across India. Call or email with what you&apos;re after and we&apos;ll send a payment link and
                a photo of the toy.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">Does the swap box take toys you didn&apos;t sell?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                It does, as long as they are clean, working and safe. We don&apos;t take soft toys for swapping, but the
                toy hospital will see them.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">Is the tinker table really free?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                Really free. Children under eight need a grown-up nearby, and there are twelve seats, so come early for
                the popular ones.
              </p>
            </details>
            <details>
              <summary>
                <span className="m-text-7 fq-q">Do you sell gift vouchers?</span>
                <span className="fq-icon" aria-hidden="true"></span>
              </summary>
              <p className="m-text fq-a">
                From ₹500, on a card the kids can actually read. They never expire, like the swap box credit.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* contact: shop address, phone, email and hours note beside an enquiry form */}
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
                <span className="m-text">Every day of the week, 9:00 AM – 9:00 PM</span>
              </li>
            </ul>
          </div>

          <form className="ct-form" onSubmit={handleContactSubmit}>
            <p className="m-text-4 ct-form__lead">
              Looking for something? Ask us and we&apos;ll tell you if a kid has tested it.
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
                Thanks, {contactForm.name || 'friend'} — we&apos;ll get back to you soon, or call{' '}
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
