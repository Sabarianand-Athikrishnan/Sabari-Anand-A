
import './Experience.css';

const experiences = [
  {
    role: 'Branch Manager & Project Co-Ordinator',
    company: 'TAK SFS PRIVATE LIMITED, Trichy',
    duration: 'July 2024 – Jan 2026',
    details: [
      'Co-Ordinator on Bajaj Fin serve CSR project in Trichy & Namakkal.',
      'Managed MIS data, reporting systems, and placement tracking for government - sponsored training projects.',
      'Conducted technical training sessions and supported operational improvements.'
    ]
  },
  {
    role: 'Recruitment Manager',
    company: 'SHASAA GROUPS, Trichy',
    duration: 'Feb 2023 – June 2024',
    details: [
      'Manage complete recruitment lifecycle, sourcing candidates through multiple channels.',
      'Coordinate interviews, build talent pipelines, and meet monthly hiring targets.',
      'Lead and mentor recruitment executives and maintain ATS & MIS reports.',
      'Develop client relationships and conduct campus drives & job fairs.'
    ]
  },
  {
    role: 'Consultant Career Support & Deployment',
    company: 'CIEL SKILLS & CAREERS CENTRE (Mafoi)',
    duration: 'May 2022 – Jan 2023',
    details: [
      'Coordinated and implemented PMKK, DDUGKY, and TNSDC projects focused on skill development and employment generation.',
      'Delivered AutoCAD and drafting training programs to mechanical trainees.',
      'Managed placement drives and developed employer linkages for sustainable outcomes.'
    ]
  },
  {
    role: 'Technical Trainer & Coordinator',
    company: 'STEPS TO SKILLS ACADEMY, Trichy',
    duration: 'Apr 2021 – May 2022',
    details: [
      'Designed and delivered hands-on mechanical drafting modules aligned with industry standards.',
      'Oversaw program documentation, student tracking, and certification processes.'
    ]
  },
  {
    role: 'Trainer / MIS Officer',
    company: 'JEYRAM EDUCATIONAL TRUST, Thanjavur',
    duration: 'Dec 2018 – Mar 2021',
    details: [
      'Managed MIS data, reporting systems, and progress tracking for government sponsored training projects.',
      'Conducted technical training sessions and supported operational improvements.'
    ]
  },
  {
    role: 'Design Engineer / Trainer',
    company: 'PRIM ENGINEERING & SCHOOL OF SKILLS TRAINING, Coimbatore & Trichy',
    duration: 'Nov 2016 – Oct 2018',
    details: [
      'Led reverse engineering projects, boiler plant detailing, and valve design for CAM programming.',
      'Ensured compliance with IBR and ASME standards in technical drafting.'
    ]
  },
  {
    role: 'SENIOR CAD & GIS Engineer',
    company: 'HEMMINGER DATA MANAGEMENT SERVICES, Trichy',
    duration: 'May 2015 – July 2016',
    details: [
      'Delivered Geospatial Information System (GIS) projects using Telka (NIS), Lidar, and Microstation platforms.',
      'Created accurate spatial data models and technical maps for engineering applications.'
    ]
  },
  {
    role: 'CAD Designer',
    company: 'MAGNASOFT CONSULTING INDIA PVT LTD, Bangalore',
    duration: 'Jun 2013 – Apr 2015',
    details: [
      'Designed piping and mechanical layouts for industrial applications.',
      'Assisted in process optimization and documentation for major engineering clients.'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title animate-fade-in">Professional Journey</h2>
        
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className={`timeline-item animate-fade-in delay-${index % 5 * 100}`}>
              <div className="timeline-marker"></div>
              <div className="timeline-content glass hover-glow">
                <div className="timeline-header">
                  <h3 className="timeline-role text-gradient">{exp.role}</h3>
                  <span className="timeline-duration">{exp.duration}</span>
                </div>
                <h4 className="timeline-company">{exp.company}</h4>
                <ul className="timeline-details">
                  {exp.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
