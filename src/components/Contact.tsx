
import { Phone, Mail, MapPin, Calendar, User } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title animate-fade-in">Get In Touch</h2>
        
        <div className="contact-container">
          <div className="contact-card glass animate-slide-left delay-200">
            <h3 className="contact-heading">Personal Details</h3>
            <div className="contact-info">
              <div className="contact-item">
                <div className="icon-box"><Calendar size={20} /></div>
                <div>
                  <h4>Date of Birth</h4>
                  <p>20 June 1993</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-box"><User size={20} /></div>
                <div>
                  <h4>Marital Status</h4>
                  <p>Unmarried</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon-box"><MapPin size={20} /></div>
                <div>
                  <h4>Address</h4>
                  <p>No. 43, Annamalai Nagar, Behind Police Quarters, Navalapattu, Trichy – 620026</p>
                </div>
              </div>

            </div>
          </div>
          
          <div className="contact-card glass animate-fade-in delay-400">
            <h3 className="contact-heading">Contact Information</h3>
            <p className="contact-desc">
              I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
            <div className="contact-methods">
              <a href="tel:+918608058076" className="contact-method glass hover-glow">
                <div className="method-icon"><Phone size={24} /></div>
                <div className="method-details">
                  <h4>Phone</h4>
                  <p>+91 8608058076</p>
                </div>
              </a>
              <a href="mailto:saatrichy200693@gmail.com" className="contact-method glass hover-glow">
                <div className="method-icon"><Mail size={24} /></div>
                <div className="method-details">
                  <h4>Email</h4>
                  <p>saatrichy200693@gmail.com</p>
                </div>
              </a>
              <a href="https://linkedin.com/in/sabarianand-athikrishnan-380161238" target="_blank" rel="noopener noreferrer" className="contact-method glass hover-glow">
                <div className="method-icon"><FaLinkedin size={24} /></div>
                <div className="method-details">
                  <h4>LinkedIn</h4>
                  <p>Sabari Anand A</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <footer className="footer glass">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Sabari Anand A. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
