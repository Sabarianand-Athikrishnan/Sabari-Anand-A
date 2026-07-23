import { useState } from 'react';
import { User, Briefcase, Code, GraduationCap, Mail, Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header glass animate-fade-in delay-100">
      <div className="container header-container">
        <div className="logo">
          <span className="text-gradient">SABARI</span> ANAND
        </div>
        
        {/* Desktop Navigation */}
        <nav className="nav desktop-nav">
          <a href="#hero" className="nav-link"><User size={18} /> About</a>
          <a href="#skills" className="nav-link"><Code size={18} /> Skills</a>
          <a href="#experience" className="nav-link"><Briefcase size={18} /> Experience</a>
          <a href="#education" className="nav-link"><GraduationCap size={18} /> Education</a>
          <a href="#contact" className="nav-link"><Mail size={18} /> Contact</a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="mobile-nav glass">
            <a href="#hero" className="nav-link" onClick={closeMenu}><User size={18} /> About</a>
            <a href="#skills" className="nav-link" onClick={closeMenu}><Code size={18} /> Skills</a>
            <a href="#experience" className="nav-link" onClick={closeMenu}><Briefcase size={18} /> Experience</a>
            <a href="#education" className="nav-link" onClick={closeMenu}><GraduationCap size={18} /> Education</a>
            <a href="#contact" className="nav-link" onClick={closeMenu}><Mail size={18} /> Contact</a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
