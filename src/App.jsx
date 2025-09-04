import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Kotari Sai Suhas</h1>
        <p>Passionate Coder & Creative Learner</p>
      </header>

      <div className="card-container">
        {/* Web Development */}
        <div className="card">
          <img src="https://www.proalley.com/blog/content/images/size/w2000/2022/11/web-design-concept-with-drawings.jpg" alt="Web Development" />
          <h2>Web Development</h2>
          <p>Building modern, responsive websites and web applications using React, JavaScript, and modern CSS frameworks.</p>
          <div className="tags">
            <span>React</span>
            <span>JavaScript</span>
          </div>
        </div>

        {/* Photography */}
        <div className="card">
          <img src="https://images.unsplash.com/photo-1518770660439-4636190af475" alt="Photography" />
          <h2>Photography</h2>
          <p>Capturing beautiful moments and landscapes, specializing in street photography and natural lighting techniques.</p>
          <div className="tags">
            <span>Creative</span>
            <span>Visual Arts</span>
          </div>
        </div>

        {/* Fitness & Health */}
        <div className="card">
          <img src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1" alt="Fitness & Health" />
          <h2>Fitness & Health</h2>
          <p>Passionate about maintaining a healthy lifestyle through regular exercise, yoga, and mindful nutrition practices.</p>
          <div className="tags">
            <span>Wellness</span>
            <span>Lifestyle</span>
          </div>
        </div>

        {/* 🎮 Gaming */}
        <div className="card">
          <img src="https://dlcdnrog.asus.com/rog/media/1513882457293.webp" alt="Gaming" />
          <h2>Gaming</h2>
          <p>I enjoy playing video games as a way to relax, stay sharp, and explore creative worlds. Gaming also inspires me to think about design, strategy, and how technology brings immersive experiences to life.</p>
          <div className="tags">
            <span>Strategy</span>
            <span>Fun</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
