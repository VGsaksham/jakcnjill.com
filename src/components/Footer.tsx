import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-in u-wrap">
        <p className="ft-word" style={{ '--len': 11 } as React.CSSProperties}>
          jakc &amp; jill
        </p>
        <svg
          className="ft-ribbon"
          data-8b-motion="wiggle"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={
            {
              '--wiggle-stroke-dashoffset-from': '1238px',
              '--wiggle-stroke-dasharray-from': '1237.63px',
              '--wiggle-stroke-dasharray-to': '1237.63px'
            } as React.CSSProperties
          }
        >
          <path
            d="M12 64C120 4 200 4 300 60S480 118 590 62 780 6 890 60 1080 116 1188 52"
            fill="none"
            stroke="currentColor"
            strokeWidth="14"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="ft-row">
          <nav aria-label="Footer">
            <ul className="ft-links" data-8b-items>
              <li>
                <a className="m-link-2" href="/#shelves" onClick={(e) => handleSectionLink(e, 'shelves')}>
                  Shelves
                </a>
              </li>
              <li>
                <Link className="m-link-2" to="/toys">
                  Catalogue
                </Link>
              </li>
              <li>
                <a className="m-link-2" href="/#hospital" onClick={(e) => handleSectionLink(e, 'hospital')}>
                  Toy hospital
                </a>
              </li>
              <li>
                <a className="m-link-2" href="/#swap" onClick={(e) => handleSectionLink(e, 'swap')}>
                  Swap box
                </a>
              </li>
              <li>
                <a className="m-link-2" href="/#gifts" onClick={(e) => handleSectionLink(e, 'gifts')}>
                  Birthday lists
                </a>
              </li>
              <li>
                <a className="m-link-2" href="/#faq" onClick={(e) => handleSectionLink(e, 'faq')}>
                  Questions
                </a>
              </li>
            </ul>
          </nav>
          <p className="m-text-5">
            &copy; {currentYear} Jakc &amp; Jill Toys &middot; Ludhiana, Punjab 141001 &middot; Design:{' '}
            <a href="https://8b.com/" style={{ color: 'inherit' }} data-8b-credit>
              8B
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
