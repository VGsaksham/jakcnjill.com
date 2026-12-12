import React, { useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import './Contact.css';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const openWhatsApp = () => {
    const msg = `Hi Jakc & Jill Toys! Name: ${formData.name || 'Visitor'}, Phone: ${formData.phone || '-'}, Subject: ${formData.subject || 'Inquiry'}. ${formData.message}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="contact-page">
      <Helmet>
        <title>Contact Jakc &amp; Jill Toys Ludhiana — Get in Touch</title>
        <meta
          name="description"
          content="Contact Jakc & Jill Toys in Ludhiana, Punjab. Phone: +91-98765-43210, Email: info@jakcnjill.com. Open Monday to Sunday, 9AM to 9PM IST."
        />
        <link rel="canonical" href="https://jakcnjill.com/contact" />
      </Helmet>

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Get in Touch</h1>
            <p>
              Questions about electric jeeps, kids bikes, or baby gear? Call us, email us, or drop by our Ludhiana
              store.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info-section">
              <h2>Contact Information</h2>
              <p>Reach out through any of these channels during store hours (9AM – 9PM IST).</p>

              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">📞</div>
                  <div className="method-content">
                    <h4>Phone &amp; WhatsApp</h4>
                    <p>
                      <a className="m-link" href="tel:+919876543210">
                        +91-98765-43210
                      </a>
                    </p>
                    <small>Monday – Sunday: 9AM – 9PM IST</small>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">✉️</div>
                  <div className="method-content">
                    <h4>Email</h4>
                    <p>
                      <a className="m-link" href="mailto:info@jakcnjill.com">
                        info@jakcnjill.com
                      </a>
                    </p>
                    <small>We typically respond within 24 hours</small>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">📍</div>
                  <div className="method-content">
                    <h4>Visit Our Store</h4>
                    <p>
                      Jakc &amp; Jill Toys
                      <br />
                      Ludhiana, Punjab 141001
                      <br />
                      India
                    </p>
                    <small>Monday – Sunday: 9AM – 9PM IST</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-section">
              <div className="form-container">
                <h2>Send us a Message</h2>
                <p>Fill out the form below or send directly via WhatsApp.</p>

                {submitted ? (
                  <div className="success-message">
                    <div className="success-icon">✅</div>
                    <h3>Message Ready</h3>
                    <p>
                      Thank you, {formData.name}! Tap below to send directly to our WhatsApp counter or email{' '}
                      <a className="m-link" href="mailto:info@jakcnjill.com">
                        info@jakcnjill.com
                      </a>
                      .
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '1rem', flexWrap: 'wrap' }}>
                      <button type="button" className="btn btn-primary" onClick={openWhatsApp}>
                        Send via WhatsApp
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
                        }}
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name">Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="Your full name"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="email">Email *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="phone">Phone</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91-98765-43210"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="subject">Subject *</label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select a subject</option>
                          <option value="general">General Inquiry</option>
                          <option value="product">Product Question</option>
                          <option value="recommendation">Gift Recommendation</option>
                          <option value="availability">Availability &amp; Pricing</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        placeholder="Tell us what toy you are looking for..."
                      />
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                      <button type="submit" className="btn btn-primary btn-large">
                        Prepare Message
                      </button>
                      <button type="button" className="btn btn-secondary btn-large" onClick={openWhatsApp}>
                        Chat on WhatsApp
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>🛡️ Are your toys safe for children?</h4>
              <p>
                Yes. Each product listing includes age recommendations and key safety features to help you choose the
                right toy.
              </p>
            </div>

            <div className="faq-item">
              <h4>💳 What payment methods do you accept?</h4>
              <p>
                We accept cash, major credit and debit cards, UPI payments (PhonePe, Google Pay, Paytm), and bank
                transfers.
              </p>
            </div>

            <div className="faq-item">
              <h4>💬 How can I check product pricing and stock?</h4>
              <p>
                Use the &ldquo;Get Product&rdquo; button on any toy detail page to send the product directly to our
                WhatsApp team, or call +91-98765-43210.
              </p>
            </div>

            <div className="faq-item">
              <h4>🏪 Can I visit your physical store?</h4>
              <p>
                Yes! Our store is in Ludhiana, Punjab (141001) and is open Monday to Sunday from 9AM to 9PM IST.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
