
import { Award, BookOpen } from 'lucide-react';
import './Education.css';

const educationList = [
  {
    degree: 'Bachelor of Business Administration (BBA)',
    institution: 'Annamalai University (Distance Education)',
    year: '2023',
    icon: <BookOpen className="text-gradient" size={32} />
  },
  {
    degree: 'Diploma in Mechanical Engineering',
    institution: 'MIET Polytechnic College',
    year: '2012',
    score: '72%',
    icon: <Award className="text-gradient" size={32} />
  }
];

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title animate-fade-in">Education</h2>
        
        <div className="edu-grid">
          {educationList.map((edu, index) => (
            <div key={index} className={`edu-card glass hover-glow animate-fade-in delay-${(index + 1) * 200}`}>
              <div className="edu-icon">
                {edu.icon}
              </div>
              <div className="edu-content">
                <h3 className="edu-degree text-gradient">{edu.degree}</h3>
                <h4 className="edu-institution">{edu.institution}</h4>
                <div className="edu-meta">
                  <span className="edu-year">{edu.year}</span>
                  {edu.score && <span className="edu-score">Score: {edu.score}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
