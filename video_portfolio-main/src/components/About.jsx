import React from 'react';
import stackImage from '../assets/about/nihlaa.png';

const skillGroups = [
  { label: 'Programming', items: ['Python', 'Java', 'SQL', 'C'] },
  {
    label: 'AI & Machine Learning',
    items: ['Machine Learning', 'Deep Learning Fundamentals', 'Generative AI', 'LLMs', 'SLMs', 'RAG', 'Embeddings', 'Vector Search'],
  },
  { label: 'Frameworks & Libraries', items: ['FastAPI', 'Flask', 'Streamlit', 'PyTorch', 'ChromaDB'] },
  { label: 'Web Development', items: ['HTML', 'CSS', 'JavaScript'] },
  { label: 'Tools', items: ['VS Code', 'Git', 'GitHub', 'Google Colab', 'Antigravity'] },
  {
    label: 'Computer Science Fundamentals',
    items: ['Data Structures and Algorithms', 'Object-Oriented Programming', 'Problem Solving', 'DBMS'],
  },
];

const InfoBlock = ({ title, delay, className = '', children }) => (
  <div data-aos="fade-up" data-aos-delay={delay} className={className}>
    <h3 className="text-black font-black uppercase tracking-widest text-sm mb-3">{title}</h3>
    <div className="text-red-50 font-semibold text-sm md:text-base leading-relaxed space-y-3">{children}</div>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Nihla KP" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">Hello!</h2>
          <p className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50">
            Hi, my name is <span className="text-black text-xl font-black mx-1 tracking-wide uppercase">Nihla KP</span>, a third-year B.Tech Artificial Intelligence and Data Science student at Kathir College of Engineering, based in Kerala, India. I am passionate about Artificial Intelligence, Machine Learning and Generative AI. I enjoy exploring emerging technologies, strengthening my programming skills and developing practical applications that solve real-world problems.
          </p>

          {/* Skills (grouped, same zoom-in animation and hover scale as before) */}
          <div id="skills" className="scroll-mt-28 mt-8 flex flex-col gap-6">
            {skillGroups.map((group, index) => (
              <div key={group.label} data-aos="zoom-in" data-aos-delay={300 + index * 150}>
                <h3 className="text-black font-black uppercase tracking-widest text-sm mb-3">{group.label}</h3>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-4 py-1.5 rounded-full bg-black/20 border border-white/40 text-white text-sm md:text-base font-bold hover:scale-110 hover:bg-black transition-all duration-300 cursor-default drop-shadow-2xl"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education, experience, certifications, achievements, goal */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 mt-16">
            <InfoBlock title="Education">
              <p>
                <span className="block text-white font-black">B.Tech – Artificial Intelligence and Data Science</span>
                Kathir College of Engineering<br />
                2024–2028 | Tamil Nadu, India
              </p>
              <p>
                <span className="block text-white font-black">Higher Secondary – Bio Science</span>
                PPMHSS Kottukkara<br />
                2022–2024 | Kerala, India
              </p>
            </InfoBlock>

            <InfoBlock title="Experience" delay="150">
              <p>
                <span className="block text-white font-black">Python Development Intern – CodeAlpha</span>
                December 2025 – January 2026 | Remote
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Completed a one-month Python internship.</li>
                <li>Developed practical Python applications.</li>
                <li>Worked on an AI Chatbot, Hangman Game, Stock Portfolio Tracker and Task Automation.</li>
              </ul>
            </InfoBlock>

            <InfoBlock title="Certifications">
              <ul className="list-disc pl-5 space-y-1">
                <li>Python Internship – CodeAlpha</li>
                <li>OS Code SIH 2026</li>
                <li>Infosys Springboard</li>
              </ul>
            </InfoBlock>

            <InfoBlock title="Achievements & Activities" delay="150">
              <p>
                <span className="block text-white font-black">HackZen'26 – National-Level Technical Fest</span>
                Participated in May 2025.
              </p>
            </InfoBlock>

            <InfoBlock title="Career Goal" className="md:col-span-2">
              <p>
                Aspiring to become an AI Engineer by building strong technical foundations, exploring innovative AI technologies and developing intelligent solutions with real-world impact.
              </p>
            </InfoBlock>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
