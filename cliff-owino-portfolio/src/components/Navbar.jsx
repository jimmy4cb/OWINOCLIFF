
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  'Home',
  'About',
  'Skills',
  'Projects',
  'AI journey',
  'Experience',
  'Education',
  'GitHub',
  'Contact'
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        CLIFF<span>OWINO.</span>
      </a>

      <div className={`nav-links ${open ? 'active' : ''}`}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(' ', '-')}`}
            onClick={() => setOpen(false)}
          >
            {link}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-contact">
        Let's talk <ArrowUpRight size={16} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>
    </nav>
  );
}
