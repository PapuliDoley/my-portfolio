import React, { useState } from 'react';
import './App.css';

// --- ASSET IMPORTS ---
import githubIcon from './assets/github.png';
import instaIcon from './assets/instagram.png';
import linkedinIcon from './assets/linkedin.png';
import progIcon from './assets/programming.png';

// --- 📸 YOUR PHOTO IS LINKED HERE 📸 ---
import profilePic from './assets/papuli.png'; 

const App = () => {
  const [activeTab, setActiveTab] = useState('home'); 
  const [showProjects, setShowProjects] = useState(false);

  const socialLinks = [
    { name: 'github', icon: githubIcon, url: 'https://github.com/PapuliDoley' },
    { name: 'linkedin', icon: linkedinIcon, url: 'https://www.linkedin.com/in/papuli-doley-46110b333/' },
    { name: 'instagram', icon: instaIcon, url: 'https://www.instagram.com/papulidole/' },
    { name: 'codeforces', icon: progIcon, url: 'https://codeforces.com/profile/Papuli' },
  ];

  // Restored your complete project list
  const myProjects = [
    { title: 'Kiwi Chat App', url: 'https://github.com/PapuliDoley/kiwi-chat-app' },
    { title: 'Pomodoro App', url: 'https://github.com/PapuliDoley/flutter-pomodoro-app' },
    { title: 'OOPs Project', url: 'https://github.com/PapuliDoley/Oops-project' },
  ];

  return (
    <div className="portfolio-wrapper">
      <div className="grid-bg"></div>

      <div className="layout">
        <header className="header-glass">
          {/* Changed blinking character for pastel aesthetic */}
          <h1>Papuli<span className="blink">✧</span></h1>
          <p className="subtitle">NIT Silchar | Developer & Programmer </p>
        </header>

        <main className="content-area">
          <aside className="sidebar">
            
            {/* PROFILE PHOTO WINDOW */}
            <div className="window profile-window">
              <div className="header black-header">profile.pfp</div>
              <div className="body profile-image-container">
                <img src={profilePic} alt="Papuli" className="profile-photo" />
              </div>
            </div>

            {/* DIRECTORY WINDOW */}
            <div className="window nav-window">
              <div className="header purple-header">Directory</div>
              <ul className="nav-links">
                <li onClick={() => setActiveTab('home')} className="clickable-link">Home.exe</li>
                <li onClick={() => setActiveTab('about')} className="clickable-link">About.txt</li>
                <li onClick={() => setShowProjects(true)} className="clickable-link">Projects.sys</li>
              </ul>
            </div>

            {/* SOCIALS WINDOW */}
            <div className="window social-window">
              <div className="header neon-header">Socials</div>
              <div className="icon-grid">
                {socialLinks.map(link => (
                  <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="icon-box">
                    <img src={link.icon} alt={link.name} className="social-pixel-icon" />
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </aside>

          {/* MAIN DISPLAY WINDOW */}
          <section className="window main-display">
            <div className="header black-header">
              <span>{activeTab === 'home' ? 'welcome.log' : 'profile.rtf'}</span>
            </div>
            <div className="body">
              {activeTab === 'home' ? (
                <div className="fade-in">
                  <h2>Welcome to my digital space.</h2>
                  <p>I build cross-platform apps and draw pixels for the soul.</p>
                  <div className="pixel-divider"></div>
                  <p className="status-note">Currently Status: Student @ NIT Silchar</p>
                </div>
              ) : (
                <div className="bio-content fade-in">
                  <h2>The Dev Behind the Pixels</h2>
                  <p>Currently pursuing my B.Tech at <strong>NIT Silchar</strong>. I specialize in <strong>Flutter</strong> and <strong>C++/Qt</strong>.</p>
                  <p>I thrive at the intersection of technical problem-solving and visual storytelling, bringing a designer's eye to every line of code.</p>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>

      {/* --- REFACTORED PROJECT DIALOGUE BOX --- */}
      {showProjects && (
        <div className="modal-overlay" onClick={() => setShowProjects(false)}>
          {/* Added small-dialogue class */}
          <div className="window dialogue-box small-dialogue" onClick={e => e.stopPropagation()}>
            <div className="header black-header">
              <span>projects.sys</span>
              <button className="close-btn" onClick={() => setShowProjects(false)}>X</button>
            </div>
            {/* Switched from grid to list structure */}
            <div className="body">
              <p className="dialogue-instr">Select a file to execute:</p>
              <ul className="project-bullet-list">
                {myProjects.map((project, index) => (
                  <li key={index}>
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-bullet-item">
                      {project.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;