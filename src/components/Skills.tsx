
import { PenTool, Box, Database, Settings } from 'lucide-react';
import './Skills.css';

const skills = [
  {
    category: 'Design Tools',
    icon: <PenTool size={32} className="text-gradient" />,
    items: ['AutoCAD (2D & 3D)', 'SolidWorks', 'Revit MEP', 'Cyclone', 'Insulator']
  },
  {
    category: 'GIS Platforms',
    icon: <Box size={32} className="text-gradient" />,
    items: ['Telka NIS', 'SmallWorld', 'Lidar', 'Microstation']
  },
  {
    category: 'Modeling Tools',
    icon: <Settings size={32} className="text-gradient" />,
    items: ['Pro-E', 'Creo']
  },
  {
    category: 'Core Competencies',
    icon: <Database size={32} className="text-gradient" />,
    items: ['Leadership & Strategy', 'Project Execution', 'Reverse Engineering', 'Process Optimization', 'Workforce Training']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title animate-fade-in">Technical Arsenal</h2>
        
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className={`skill-card glass hover-glow animate-fade-in delay-${(index + 1) * 100}`}
            >
              <div className="skill-icon-wrapper">
                {skill.icon}
              </div>
              <h3 className="skill-category">{skill.category}</h3>
              <ul className="skill-list">
                {skill.items.map((item, i) => (
                  <li key={i} className="skill-item">
                    <span className="bullet"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
