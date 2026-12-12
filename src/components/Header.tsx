import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  const lastY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pendingFocusRef = useRef<'close' | 'menu' | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  openRef.current = open;

  // Hide floating bar on scroll down past 80px, reveal on scroll up
  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (openRef.current || y <= 80) {
        setHidden(false);
        lastY.current = y;
        return;
      }
      if (y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const changeOpen = (next: boolean) => {
    pendingFocusRef.current = next ? 'close' : 'menu';
    if (next) {
      window.motion8bWheel?.stop();
    } else {
      window.motion8bWheel?.start();
    }
    setOpen(next);
  };

  useEffect(() => {
    if (pendingFocusRef.current === 'close') {
      closeButtonRef.current?.focus();
    } else if (pendingFocusRef.current === 'menu') {
      menuButtonRef.current?.focus();
    }
    pendingFocusRef.current = null;
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) {
        changeOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    setOpen(false);
    setHidden(false);
    window.motion8bWheel?.start();
  }, [location.pathname]);

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    if (open) {
      setOpen(false);
      window.motion8bWheel?.start();
    }
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <header
      id="navigation"
      data-8b-section="navigation"
      data-8b-bar="hide"
      data-8b-bar-after="80px"
      data-hidden={hidden ? '' : undefined}
      data-open={open ? '' : undefined}
    >
      <Link
        className="nav__logo"
        to="/"
        onClick={(e) => {
          if (location.pathname === '/') {
            handleSectionLink(e, 'opening');
          } else if (open) {
            setOpen(false);
            window.motion8bWheel?.start();
          }
        }}
        aria-label="Jakc & Jill, back to the top"
      >
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path
            d="M20 21c0-2 2-3 3.4-1.8 1.8 1.6.4 4.8-2.4 5-3.6.2-5.6-3.6-4-6.6 2-3.8 7.4-4.2 10-1 3 3.6 1.4 9.4-3.2 10.8-5 1.6-10.2-2-10.6-7.2-.4-6 4.6-10.8 10.6-10.6 6.8.2 11.4 6.6 10 13.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <span>jakc &amp; jill</span>
      </Link>

      <button
        ref={menuButtonRef}
        className="m-btn-3 nav__menu"
        type="button"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => changeOpen(true)}
      >
        <span className="m-btn-3__icon" aria-hidden="true">
          <svg viewBox="0 0 18 18">
            <path d="M2 5h14M2 9.5h14M2 14h9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </span>
        <span>Menu</span>
      </button>

      <nav className="nav__links" id="nav-links" aria-label="Main">
        <button
          ref={closeButtonRef}
          className="m-btn-3 nav__close"
          type="button"
          aria-label="Close the menu"
          onClick={() => changeOpen(false)}
        >
          <span className="m-btn-3__icon" aria-hidden="true">
            <svg viewBox="0 0 18 18">
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </span>
        </button>
        <ul data-8b-items>
          <li>
            <a className="m-link-2" href="/#shelves" onClick={(e) => handleSectionLink(e, 'shelves')}>
              Shelves
            </a>
          </li>
          <li>
            <a className="m-link-2" href="/#squad" onClick={(e) => handleSectionLink(e, 'squad')}>
              Test Squad
            </a>
          </li>
          <li>
            <a className="m-link-2" href="/#hospital" onClick={(e) => handleSectionLink(e, 'hospital')}>
              Toy hospital
            </a>
          </li>
          <li>
            <a className="m-link-2" href="/#tinker" onClick={(e) => handleSectionLink(e, 'tinker')}>
              Tinker table
            </a>
          </li>
          <li>
            <Link
              className="m-link-2"
              to="/toys"
              onClick={() => {
                if (open) {
                  setOpen(false);
                  window.motion8bWheel?.start();
                }
              }}
            >
              Catalogue
            </Link>
          </li>
          <li>
            <a className="m-link-2" href="/#contact" onClick={(e) => handleSectionLink(e, 'contact')}>
              Visit
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
