
import { Download, ChevronRight } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import profileImg from '../assets/profile-nobg.png';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero section">
      <div className="container hero-container">
        <div className="hero-content animate-slide-left delay-200">
          <h2 className="greeting">Hello, I'm</h2>
          <h1 className="name">SABARI ANAND A</h1>
          <h3 className="role text-gradient">Branch Manager</h3>
          
          <p className="summary">
            Dynamic and results-oriented Manager with more than a decade of experience driving excellence in technical design, project leadership, training operations, and business development. Skilled at aligning organizational goals with technical innovation and people growth.
          </p>
          
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Let's Talk <ChevronRight size={18} />
            </a>
            <a href="/resume.pdf" download="Sabari_Anand_Resume.pdf" className="btn btn-outline">
              Resume <Download size={18} />
            </a>
            <a href="https://linkedin.com/in/sabarianand-athikrishnan-380161238" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              LinkedIn <FaLinkedin size={18} />
            </a>
          </div>
        </div>
        
        <div className="hero-image-container animate-fade-in delay-400">
          <div className="image-wrapper animate-float">
            <img src={profileImg} alt="Sabari Anand A" className="profile-img" />
            <div className="image-glow"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
