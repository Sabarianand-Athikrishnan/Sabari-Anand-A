
import { User, Briefcase, Code, GraduationCap, Mail } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header glass animate-fade-in delay-100">
      <div className="container header-container">
        <div className="logo">
          <span className="text-gradient">SABARI</span> ANAND
        </div>
        <nav className="nav">
          <a href="#hero" className="nav-link"><User size={18} /> About</a>
          <a href="#skills" className="nav-link"><Code size={18} /> Skills</a>
          <a href="#experience" className="nav-link"><Briefcase size={18} /> Experience</a>
          <a href="#education" className="nav-link"><GraduationCap size={18} /> Education</a>
          <a href="#contact" className="nav-link"><Mail size={18} /> Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
