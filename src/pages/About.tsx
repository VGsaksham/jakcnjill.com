import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from '@dr.pogodin/react-helmet';
import { toys, categories } from '../data/toys';
import './About.css';

const About: React.FC = () => {
  return (
    <div className="about-page">
      <Helmet>
        <title>About Jakc &amp; Jill Toys — Ludhiana, Punjab Toy Store</title>
        <meta
          name="description"
          content="Learn about Jakc & Jill Toys in Ludhiana, Punjab — electric 4x4 jeeps, kids sports bikes, baby gear, cradles, walkers and educational toys."
        />
        <link rel="canonical" href="https://jakcnjill.com/about" />
      </Helmet>

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1>About Jakc &amp; Jill Toys</h1>
            <p>
              Ludhiana&apos;s kids toy &amp; baby gear destination — electric 4&times;4 jeeps, kids bikes, strollers,
              cradles, walkers and more.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <h2>Our Store in Ludhiana</h2>
              <p>
                Jakc &amp; Jill Toys serves families across Ludhiana and Punjab with a wide selection of ride-on
                electric jeeps, battery sports bikes, baby essentials and everyday toys for growing kids.
              </p>
              <p>
                Every item in our catalog includes recommended age ranges, clear key features and photos so parents can
                pick the right fit online before visiting us in person.
              </p>
              <p>
                We&apos;re open Monday to Sunday from 9:00 AM to 9:00 PM IST, and our team is reachable directly on
                WhatsApp at +91-98765-43210 for quick availability checks.
              </p>
            </div>
            <div className="story-image">
              <img
                src="https://images.unsplash.com/photo-1761396742176-b6a5f17f9620?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG95JTIwc3RvcmUlMjB3aW5kb3d8ZW58MXwwfHx8MTc5MTQxNDUwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=900&q=60"
                alt="Jakc & Jill Toys storefront display"
                style={{ width: '100%', borderRadius: 'var(--radius-1)', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">What We Focus On</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🛡️</div>
              <h3>Safety First</h3>
              <p>Clear age recommendations and sturdy builds across ride-ons, bikes and newborn gear.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚗</div>
              <h3>Electric Rideables</h3>
              <p>4&times;4 electric jeeps, remote-control cars, LED headlights and built-in music systems.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚲</div>
              <h3>Bikes &amp; Scooters</h3>
              <p>Battery-operated sports bikes and classic scooters built for young riders.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🍼</div>
              <h3>Baby Essentials</h3>
              <p>Co-sleeper bassinets, travel cots, convertible highchairs, walkers and bouncers.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💬</div>
              <h3>Direct WhatsApp Help</h3>
              <p>Tap &ldquo;Get Product&rdquo; on any toy page to message us with the exact model link and photo.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🏪</div>
              <h3>Open Every Day</h3>
              <p>Visit our Ludhiana store any day of the week between 9:00 AM and 9:00 PM IST.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Summary (real counts from src/data/toys.ts) */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Catalog</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">{toys.length}</div>
              <div className="stat-label">Listed Products</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{categories.length}</div>
              <div className="stat-label">Toy Categories</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">9AM–9PM</div>
              <div className="stat-label">Open Mon–Sun</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">Ludhiana</div>
              <div className="stat-label">Punjab 141001, India</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section">
        <div className="container">
          <div className="cta-content">
            <h2>Explore the Full Toy Collection</h2>
            <p>Browse electric jeeps, kids bikes and baby gear, or reach out to our Ludhiana store.</p>
            <div className="cta-buttons">
              <Link to="/toys" className="btn btn-primary">
                Browse Our Collection
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
