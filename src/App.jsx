import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Coffee, Menu, X, Instagram, Facebook, ArrowUpRight } from 'lucide-react';

export default function App({ children }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark"><Coffee size={22} /></span>
          <span>
            BLOOM
          </span>
        </Link>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? 'nav open' : 'nav'}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/about" onClick={close}>Our story</NavLink>
          <a href="/#menu" onClick={close}>Menu</a>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>

          <Link className="nav-cta" to="/contact" onClick={close}>
            Find your table <ArrowUpRight size={16} />
          </Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="footer-top">
          <div>
            <Link to="/" className="brand footer-brand">
              <span className="brand-mark"><Coffee size={22} /></span>
              <span>
                BLOOM
              </span>
            </Link>
          </div>
          <div>
            <h4>CONTACT</h4>
            <p>24 Garden Lane, Pune, India</p>
            <p>bloomcafe@gmail.com</p>
            <p>+91 98765 43210</p>
          </div>

          <div>
             <p className="footer-note">
              A little pause in your everyday.<br />
              Made with care, served with love.
            </p>
            <div className="socials">
              <a href="https://instagram.com" aria-label="Instagram"><Instagram /></a>
              <a href="https://facebook.com" aria-label="Facebook"><Facebook /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <h3>&copy; Bloom Cafe. Made for slow mornings.</h3>
        </div>
      </footer>
    </>
  );
}